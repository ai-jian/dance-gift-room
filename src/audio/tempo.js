/**
 * The room's beat clock: a map between seconds and beats that never jumps.
 *
 * Tempo is piecewise: constant stretches, joined by glides in which the tempo
 * moves in a straight line from one BPM to the next. Because every stretch
 * starts at the beat where the last one ended, the beat count is continuous
 * through any number of tempo changes — dancers never lose their place.
 *
 * Pure maths, no audio: unit-tested in tests/unit/audio-tempo.test.js.
 * Implements design/audio/audio-direction.md, "One clock".
 */

/**
 * @typedef {object} TempoSegment
 * @property {number} t0 Start time in seconds.
 * @property {number} b0 Beat count at `t0`.
 * @property {number} bpm0 Tempo at `t0`.
 * @property {number} bpm1 Tempo at the end of the stretch (same as `bpm0` when steady).
 * @property {number} dur Length in seconds; Infinity for the last, steady stretch.
 * @property {number} beats Length in beats; Infinity for the last, steady stretch.
 */

export class TempoMap {
  /**
   * @param {number} bpm Starting tempo.
   * @param {number} [time] Time, in seconds, at which `beat` happens.
   * @param {number} [beat] Beat count at `time`.
   */
  constructor(bpm, time = 0, beat = 0) {
    /** @type {TempoSegment[]} */
    this.segments = [{ t0: time, b0: beat, bpm0: bpm, bpm1: bpm, dur: Infinity, beats: Infinity }];
  }

  /** The stretch that contains time `t` (the first one for times before the map starts). */
  segmentAtTime(t) {
    const s = this.segments;
    for (let i = s.length - 1; i > 0; i--) if (t >= s[i].t0) return s[i];
    return s[0];
  }

  /** The stretch that contains beat `b`. */
  segmentAtBeat(b) {
    const s = this.segments;
    for (let i = s.length - 1; i > 0; i--) if (b >= s[i].b0) return s[i];
    return s[0];
  }

  /**
   * Beat count at a time. Continuous and strictly increasing.
   * @param {number} t Seconds.
   * @returns {number}
   */
  beatAt(t) {
    const g = this.segmentAtTime(t);
    const tau = t - g.t0;
    if (g.bpm0 === g.bpm1 || !Number.isFinite(g.dur)) return g.b0 + (tau * g.bpm0) / 60;
    const x = Math.min(tau, g.dur);
    return g.b0 + (g.bpm0 * x + ((g.bpm1 - g.bpm0) * x * x) / (2 * g.dur)) / 60;
  }

  /**
   * Time at which a beat happens (the inverse of `beatAt`).
   * @param {number} b Beat count.
   * @returns {number} Seconds.
   */
  timeAt(b) {
    const g = this.segmentAtBeat(b);
    const beta = b - g.b0;
    if (g.bpm0 === g.bpm1 || !Number.isFinite(g.dur)) return g.t0 + (beta * 60) / g.bpm0;
    // Solve a·τ² + bpm0·τ − 60β = 0 in the form that stays exact when a is tiny.
    const a = (g.bpm1 - g.bpm0) / (2 * g.dur);
    const disc = Math.sqrt(Math.max(0, g.bpm0 * g.bpm0 + 240 * a * beta));
    return g.t0 + (120 * beta) / (g.bpm0 + disc);
  }

  /**
   * Tempo at a time, in BPM.
   * @param {number} t Seconds.
   */
  bpmAt(t) {
    const g = this.segmentAtTime(t);
    if (g.bpm0 === g.bpm1 || !Number.isFinite(g.dur)) return g.bpm0;
    const k = Math.min(1, Math.max(0, (t - g.t0) / g.dur));
    return g.bpm0 + (g.bpm1 - g.bpm0) * k;
  }

  /** The tempo the map settles on after every planned change. */
  get finalBpm() {
    return this.segments[this.segments.length - 1].bpm1;
  }

  /**
   * Forgets every tempo change planned at or after a beat, leaving the tempo
   * that was in force just before it. Used when a planned change is replaced.
   * @param {number} beat
   */
  clearFrom(beat) {
    const s = this.segments;
    while (s.length > 1 && s[s.length - 1].b0 >= beat) s.pop();
    const last = s[s.length - 1];
    if (Number.isFinite(last.dur)) {
      // The last remaining stretch was a glide whose follower we removed: let it run on at its end tempo.
      s.push({ t0: last.t0 + last.dur, b0: last.b0 + last.beats, bpm0: last.bpm1, bpm1: last.bpm1, dur: Infinity, beats: Infinity });
    }
  }

  /**
   * Changes tempo at a beat, either at once or as a glide over some beats.
   * The beat count carries straight on.
   * @param {number} bpm New tempo.
   * @param {number} atBeat Beat at which the change starts (not before the last planned change).
   * @param {number} [overBeats] Beats the glide lasts; 0 changes at once.
   * @returns {{startTime: number, endTime: number, endBeat: number}} When the change starts and when the new tempo is reached.
   */
  changeAt(bpm, atBeat, overBeats = 0) {
    this.clearFrom(atBeat);
    const s = this.segments;
    const last = s[s.length - 1];
    const startBeat = Math.max(atBeat, last.b0);
    const startTime = this.timeAt(startBeat);
    const from = last.bpm1;
    // Close the steady stretch at the start of the change.
    last.dur = startTime - last.t0;
    last.beats = startBeat - last.b0;
    if (last.beats <= 0) s.pop();
    let endTime = startTime;
    let endBeat = startBeat;
    if (overBeats > 0 && from !== bpm) {
      const dur = (120 * overBeats) / (from + bpm);
      s.push({ t0: startTime, b0: startBeat, bpm0: from, bpm1: bpm, dur, beats: overBeats });
      endTime = startTime + dur;
      endBeat = startBeat + overBeats;
    } else if (overBeats > 0) {
      endBeat = startBeat + overBeats;
      endTime = startTime + (overBeats * 60) / bpm;
      s.push({ t0: startTime, b0: startBeat, bpm0: bpm, bpm1: bpm, dur: endTime - startTime, beats: overBeats });
    }
    s.push({ t0: endTime, b0: endBeat, bpm0: bpm, bpm1: bpm, dur: Infinity, beats: Infinity });
    return { startTime, endTime, endBeat };
  }

  /**
   * Moves the whole map in time without touching the beat count. Used when the
   * clock switches from the page timer to the audio clock.
   * @param {number} dt Seconds to add to every time.
   */
  shift(dt) {
    for (const g of this.segments) g.t0 += dt;
  }

  /**
   * Drops stretches that ended before a time, so a long session keeps a short list.
   * @param {number} t Seconds.
   */
  prune(t) {
    const s = this.segments;
    while (s.length > 1 && s[1].t0 <= t) s.shift();
  }
}
