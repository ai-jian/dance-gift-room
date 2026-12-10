/**
 * The conductor: turns the beat clock into a stream of 16th-note steps to
 * play, and carries out vibe changes on bar lines.
 *
 * It owns the tempo map and decides, for every step, which song it belongs to
 * and where in that song's loop it falls. A vibe change is planned ahead: the
 * bar(s) before the landing are a "transition" in which the old song plays out
 * while the tempo glides to the new song's tempo; the new song starts on the
 * landing downbeat. The beat count never resets.
 *
 * Pure logic, no audio and no timers: unit-tested in
 * tests/unit/audio-conductor.test.js.
 * Implements design/audio/audio-direction.md, "One clock" and "Changing vibe".
 */
import { TempoMap } from './tempo.js';

/**
 * @typedef {object} Step
 * @property {number} step Global 16th-note count since the clock started.
 * @property {number} time Clock time of the step, in seconds (straight grid, no swing).
 * @property {number} dur Length of this step in seconds.
 * @property {number} beat Global beat count at the step (step / 4).
 * @property {number} bar Global bar count.
 * @property {number} stepInBar 0..15.
 * @property {string} vibe Id of the song this step belongs to.
 * @property {number} songBar Bars since this song landed (0 on its first bar).
 * @property {number} bpm Tempo at the step.
 * @property {{to: string, bar: number, bars: number}|null} transition Set while the old song is playing out: target vibe, which transition bar this is (0-based) and how many there are.
 * @property {boolean} landing True on the first step of a new vibe.
 * @property {string|null} from On a landing step, the vibe that was left.
 */

export class Conductor {
  /**
   * @param {object} o
   * @param {string} o.vibe Id of the first vibe.
   * @param {number} o.bpm Its tempo.
   * @param {number} [o.time] Clock time at which beat 0 happens.
   * @param {number} [o.stepsPerBeat] 16th notes: 4.
   * @param {number} [o.beatsPerBar] 4/4: 4.
   */
  constructor({ vibe, bpm, time = 0, stepsPerBeat = 4, beatsPerBar = 4 }) {
    this.stepsPerBeat = stepsPerBeat;
    this.beatsPerBar = beatsPerBar;
    this.stepsPerBar = stepsPerBeat * beatsPerBar;
    this.tempo = new TempoMap(bpm, time, 0);
    /** Next step that has not been handed out yet. */
    this.nextStep = 0;
    /** The vibe that is sounding at `nextStep`, and the bar it landed on. */
    this.current = { vibe, landBar: 0 };
    /** @type {{vibe: string, bpm: number, startBar: number, landBar: number, bars: number}|null} A planned change. */
    this.pending = null;
    /** @type {{vibe: string, bpm: number, bars: number}|null} A change asked for while another was already under way. */
    this.queued = null;
  }

  /** Beat count at a clock time. */
  beatAt(time) {
    return this.tempo.beatAt(time);
  }

  /** Clock time of a beat. */
  timeOfBeat(beat) {
    return this.tempo.timeAt(beat);
  }

  /** Clock time of a global step. */
  timeOfStep(step) {
    return this.tempo.timeAt(step / this.stepsPerBeat);
  }

  /** The vibe everything is heading for: the queued one, else the pending one, else the current one. */
  get targetVibe() {
    return (this.queued ?? this.pending ?? this.current).vibe;
  }

  /**
   * Plans a change of vibe. The old song plays `bars` transition bars from the
   * next bar line that has not been handed out yet, then the new one lands.
   * @param {string} vibe Id of the vibe to change to.
   * @param {number} bpm Its tempo.
   * @param {number} [bars] Transition bars before the landing (0 = land on the next bar line).
   * @returns {{startBar: number, landBar: number, startBeat: number, landBeat: number, startTime: number, landTime: number}|null}
   *   The plan, or null when nothing changes (already there) or the change was queued behind one in progress.
   */
  requestVibe(vibe, bpm, bars = 1) {
    if (this.pending) {
      const started = this.nextStep > this.pending.startBar * this.stepsPerBar;
      if (started) {
        // Too late to turn round: finish this change, then go on to the new one.
        this.queued = vibe === this.pending.vibe ? null : { vibe, bpm, bars };
        return null;
      }
      this.pending = null;
      this.queued = null;
    }
    if (vibe === this.current.vibe) {
      // Back to where we are: cancel any tempo change planned for the abandoned one.
      this.tempo.clearFrom(Math.ceil(this.nextStep / this.stepsPerBar) * this.beatsPerBar);
      return null;
    }
    const startBar = Math.ceil(this.nextStep / this.stepsPerBar);
    const landBar = startBar + bars;
    const startBeat = startBar * this.beatsPerBar;
    const landBeat = landBar * this.beatsPerBar;
    const { startTime, endTime } = this.tempo.changeAt(bpm, startBeat, bars * this.beatsPerBar);
    this.pending = { vibe, bpm, startBar, landBar, bars };
    return { startBar, landBar, startBeat, landBeat, startTime, landTime: endTime };
  }

  /**
   * Hands out every step that starts before `until`.
   * @param {number} until Clock time, in seconds (now + lookahead).
   * @param {number} [max] Safety cap on steps per call.
   * @returns {Step[]}
   */
  advance(until, max = 512) {
    /** @type {Step[]} */
    const out = [];
    while (out.length < max) {
      const step = this.nextStep;
      const time = this.timeOfStep(step);
      if (time >= until) break;
      const bar = Math.floor(step / this.stepsPerBar);
      const stepInBar = step - bar * this.stepsPerBar;
      let landing = false;
      let from = null;
      if (this.pending && stepInBar === 0 && bar >= this.pending.landBar) {
        from = this.current.vibe;
        this.current = { vibe: this.pending.vibe, landBar: this.pending.landBar };
        this.pending = null;
        landing = true;
      }
      const p = this.pending;
      out.push({
        step,
        time,
        dur: this.timeOfStep(step + 1) - time,
        beat: step / this.stepsPerBeat,
        bar,
        stepInBar,
        vibe: this.current.vibe,
        songBar: bar - this.current.landBar,
        bpm: this.tempo.bpmAt(time),
        transition: p && bar >= p.startBar ? { to: p.vibe, bar: bar - p.startBar, bars: p.bars } : null,
        landing,
        from,
      });
      this.nextStep = step + 1;
      if (landing && this.queued) {
        const q = this.queued;
        this.queued = null;
        this.requestVibe(q.vibe, q.bpm, q.bars);
      }
    }
    this.tempo.prune(until - 30);
    return out;
  }

  /**
   * Skips ahead without handing out steps, keeping vibe changes in order. Used
   * when the page was asleep and the steps in between are long past.
   * @param {number} time Clock time to catch up to.
   * @returns {Step[]} Only the landing steps that were passed, so listeners still hear about vibe changes.
   */
  skipTo(time) {
    return this.advance(time, 1e6).filter((s) => s.landing);
  }
}
