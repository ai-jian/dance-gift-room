/**
 * Renders the game's audio to a buffer without playing it, using the same
 * engine and scheduling as the live game. Used to check levels and to export
 * listening clips (see src/audio/dev/). Browser only (needs OfflineAudioContext).
 */
import { MusicEngine } from './index.js';

/**
 * @typedef {object} ScriptItem
 * @property {number} [t] When, in seconds. @property {number} [beat] Or when, in beats.
 * @property {'setVibe'|'sfx'|'say'|'intensity'|'focus'|'addFriend'|'count'} do
 * @property {any[]} [args]
 */

/**
 * @param {object} spec
 * @param {number} spec.seconds Length of the clip.
 * @param {string} [spec.vibe] Starting vibe.
 * @param {number} [spec.intensity] 0–3.
 * @param {boolean} [spec.music] False to render effects and voices over silence.
 * @param {{personality: string, seed?: string}[]} [spec.choir]
 * @param {ScriptItem[]} [spec.script] In time order.
 * @param {number} [spec.sampleRate]
 * @returns {Promise<{buffer: AudioBuffer, log: object[]}>}
 */
export async function renderClip(spec) {
  const rate = spec.sampleRate ?? 44100;
  const ctx = new OfflineAudioContext(2, Math.ceil(rate * spec.seconds), rate);
  const engine = new MusicEngine({ context: ctx, vibe: spec.vibe });
  if (spec.intensity != null) engine.setIntensity(spec.intensity);
  if (spec.choir) { engine.setChoir(spec.choir); engine.choir.forEach((m) => { m.fresh = false; }); }
  if (spec.music === false) engine.mixer.music.gain.value = 0;
  if (spec.solo) { engine.solo = spec.solo; engine.mixer.ambience.gain.value = 0; engine.mixer.sfx.gain.value = 0; }
  const log = [];
  // Record who speaks when, to check that no creature talks over itself.
  const claims = [];
  const claim = engine.gate.claim.bind(engine.gate);
  engine.gate.claim = (who, from, to) => { claims.push({ who: String(who), from, to }); claim(who, from, to); };
  engine.on('vibe', (e) => log.push({ type: 'vibe', ...e, time: engine.conductor.timeOfBeat(e.beat) }));
  engine.on('transition', (e) => log.push({ type: 'transition', ...e }));
  engine.on('hit', (e) => log.push({ type: 'hit', kind: e.kind, time: e.time, vibe: e.vibe }));
  for (const item of spec.script ?? []) {
    const t = item.t ?? engine.conductor.timeOfBeat(item.beat);
    engine.update(t);
    engine.virtualNow = t;
    const a = item.args ?? [];
    if (item.do === 'setVibe') log.push({ type: 'plan', ...engine.setVibe(...a) });
    else if (item.do === 'sfx') engine.sfx.play(a[0], a[1]);
    else if (item.do === 'say') engine.voice.say(a[0], a[1], a[2]);
    else if (item.do === 'intensity') engine.setIntensity(a[0]);
    else if (item.do === 'focus') engine.setFocus(a[0]);
    else if (item.do === 'addFriend') engine.addFriend(...a);
    else throw new Error(`Unknown script action: ${item.do}`);
  }
  engine.update(spec.seconds);
  engine.virtualNow = spec.seconds;
  engine.emitDue(spec.seconds + 1);
  const buffer = await ctx.startRendering();
  return { buffer, log, voices: voiceOverlap(claims) };
}

/**
 * Counts overlapping voices from a list of who spoke when.
 * @param {{who: string, from: number, to: number}[]} claims
 * @returns {{lines: number, sameCreatureOverlaps: number, maxAtOnce: number}}
 *   `sameCreatureOverlaps` must be 0; `maxAtOnce` is the most creatures heard at the same moment.
 */
export function voiceOverlap(claims) {
  let same = 0;
  let max = 0;
  claims.forEach((a, i) => {
    const together = new Set([a.who]);
    claims.forEach((b, j) => {
      if (i === j || b.from >= a.to - 1e-6 || a.from >= b.to - 1e-6) return;
      if (b.who === a.who && j > i) same++;
      if (b.from <= a.from) together.add(b.who);
    });
    max = Math.max(max, together.size);
  });
  return { lines: claims.length, sameCreatureOverlaps: same, maxAtOnce: max };
}

/**
 * Measures a rendered buffer.
 * @param {AudioBuffer} buffer
 * @returns {{peak: number, peakDb: number, rmsDb: number, clipped: number, overKnee: number, dc: number, bands: {low: number, mid: number, high: number}, silentTail: boolean}}
 *   `clipped` = samples at full scale; `overKnee` = share of samples above 0.7 (where the safety curve starts to bend);
 *   `bands` = share of energy below 200 Hz, 200 Hz–3 kHz, and above.
 */
export function measure(buffer) {
  const n = buffer.length;
  let peak = 0, sum = 0, clipped = 0, over = 0, dc = 0;
  let lowE = 0, midE = 0, highE = 0;
  const rate = buffer.sampleRate;
  const a1 = 1 - Math.exp((-2 * Math.PI * 200) / rate);
  const a2 = 1 - Math.exp((-2 * Math.PI * 3000) / rate);
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const d = buffer.getChannelData(ch);
    let lp1 = 0, lp2 = 0;
    for (let i = 0; i < n; i++) {
      const x = d[i];
      const a = Math.abs(x);
      if (a > peak) peak = a;
      if (a >= 0.999) clipped++;
      if (a > 0.7) over++;
      sum += x * x;
      dc += x;
      lp1 += a1 * (x - lp1);
      lp2 += a2 * (x - lp2);
      lowE += lp1 * lp1;
      midE += (lp2 - lp1) * (lp2 - lp1);
      highE += (x - lp2) * (x - lp2);
    }
  }
  const total = n * buffer.numberOfChannels;
  const e = lowE + midE + highE || 1;
  const dbv = (v) => (v > 0 ? 20 * Math.log10(v) : -Infinity);
  return {
    peak, peakDb: dbv(peak), rmsDb: dbv(Math.sqrt(sum / total)), clipped, overKnee: over / total, dc: dc / total,
    bands: { low: lowE / e, mid: midE / e, high: highE / e },
  };
}

/**
 * Checks that drum hits sound where the clock says. Render with only the kick
 * playing (`spec.solo`), then compare each expected time with the first sample
 * where the sound jumps up.
 * @param {AudioBuffer} buffer
 * @param {number[]} times Expected hit times in seconds.
 * @returns {{meanOffsetMs: number, minOffsetMs: number, maxOffsetMs: number, found: number, expected: number}}
 *   A small constant positive offset is the limiter's look-ahead; what matters is that min and max agree.
 */
export function onsetOffsets(buffer, times) {
  const rate = buffer.sampleRate;
  const d = buffer.getChannelData(0);
  const before = Math.floor(rate * 0.02);
  const after = Math.floor(rate * 0.05);
  const offs = [];
  for (const t of times) {
    const c = Math.round(t * rate);
    if (c - before < 0 || c + after >= d.length) continue;
    let peak = 0;
    for (let i = c - before; i < c + after; i++) peak = Math.max(peak, Math.abs(d[i]));
    if (peak < 0.01) continue;
    // The onset is the first place where the next 2 ms are much louder than the 2 ms before.
    const w = Math.floor(rate * 0.002);
    for (let i = c - before + w; i < c + after - w; i++) {
      let pre = 0, post = 0;
      for (let k = 1; k <= w; k++) { pre = Math.max(pre, Math.abs(d[i - k])); post = Math.max(post, Math.abs(d[i + k])); }
      if (post > peak * 0.15 && post > pre * 3) { offs.push(((i - c) / rate) * 1000); break; }
    }
  }
  const mean = offs.reduce((s, x) => s + x, 0) / (offs.length || 1);
  return { meanOffsetMs: mean, minOffsetMs: Math.min(...offs), maxOffsetMs: Math.max(...offs), found: offs.length, expected: times.length };
}

/**
 * Encodes a buffer as a 16-bit WAV file.
 * @param {AudioBuffer} buffer
 * @returns {Uint8Array}
 */
export function toWav(buffer) {
  const ch = buffer.numberOfChannels;
  const n = buffer.length;
  const bytes = new Uint8Array(44 + n * ch * 2);
  const v = new DataView(bytes.buffer);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + n * ch * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
  v.setUint32(24, buffer.sampleRate, true); v.setUint32(28, buffer.sampleRate * ch * 2, true);
  v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * ch * 2, true);
  const data = Array.from({ length: ch }, (_, c) => buffer.getChannelData(c));
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { const x = Math.max(-1, Math.min(1, data[c][i])); v.setInt16(o, x < 0 ? x * 0x8000 : x * 0x7fff, true); o += 2; }
  return bytes;
}
