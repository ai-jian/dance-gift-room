/**
 * Keeps the beat clock running when the browser's audio clock does not.
 *
 * The music clock normally follows the audio hardware clock. A browser can
 * stop that clock in the middle of a session (the output device changes, the
 * laptop sleeps, the tab is interrupted), and it sometimes stays stopped
 * until the page asks for it again. While it is stopped this guard carries
 * the clock on the page timer, so the dance never freezes, and says what to
 * do to get the sound back.
 */
export class ClockGuard {
  /**
   * @param {object} cfg `mix.recover`
   * @param {number} cfg.stallSec The audio clock standing still this long (while reported as running) counts as lost.
   * @param {number} cfg.retrySec How often to ask the browser to resume.
   * @param {number} cfg.rebuildSec A clock that is "running" but stands still this long is replaced with a new one.
   */
  constructor(cfg) {
    this.cfg = cfg;
    /** True while the audio clock is not usable. */
    this.lost = false;
    this.offset = 0;
    this.goodNow = null;
    this.goodPage = 0;
    this.lastCtxTime = null;
    this.movedAtPage = 0;
    this.lostAtPage = 0;
    this.lastRetryPage = -Infinity;
    /** How many times the sound was lost and found again. */
    this.recoveries = 0;
  }

  /** Locks the music clock to the audio clock: `clockNow` is the music time at audio time `ctxTime`. */
  lock(clockNow, ctxTime, page) {
    this.offset = clockNow - ctxTime;
    this.goodNow = clockNow;
    this.goodPage = page;
    this.lastCtxTime = ctxTime;
    this.movedAtPage = page;
    this.lost = false;
  }

  /**
   * Takes a reading and decides what to do.
   * @param {string} state The audio context's state ('running', 'suspended', 'interrupted', 'closed').
   * @param {number} ctxTime The audio context's `currentTime`.
   * @param {number} page Page-timer seconds.
   * @returns {{now: number, lost: boolean, recovered: boolean, resume: boolean, rebuild: boolean}}
   *   `now` is the music clock; `recovered` is true on the reading where sound came back (the clock was re-locked);
   *   `resume` asks the caller to call `ctx.resume()`; `rebuild` asks for a new audio context.
   */
  read(state, ctxTime, page) {
    const moved = ctxTime !== this.lastCtxTime;
    if (moved) { this.lastCtxTime = ctxTime; this.movedAtPage = page; }
    const healthy = state === 'running' && (moved || page - this.movedAtPage < this.cfg.stallSec);
    let recovered = false;
    if (!this.lost && !healthy) {
      this.lost = true;
      this.lostAtPage = page;
      this.lastRetryPage = -Infinity;
    } else if (this.lost && state === 'running' && moved) {
      // Sound is back: carry on from where the page timer has brought the clock.
      this.lock(this.goodNow + (page - this.goodPage), ctxTime, page);
      this.recoveries++;
      recovered = true;
    }
    if (!this.lost) {
      // Remembered only when the audio clock has really moved, so that a clock found dead later is picked up
      // from the moment it stopped, not from the moment that was noticed.
      if (moved || recovered) { this.goodNow = ctxTime + this.offset; this.goodPage = page; }
      return { now: ctxTime + this.offset, lost: false, recovered, resume: false, rebuild: false };
    }
    const resume = page - this.lastRetryPage >= this.cfg.retrySec;
    if (resume) this.lastRetryPage = page;
    const rebuild = (state === 'closed' || state === 'running') && page - this.lostAtPage >= this.cfg.rebuildSec;
    return { now: this.goodNow + (page - this.goodPage), lost: true, recovered: false, resume: resume && state !== 'closed', rebuild };
  }

  /** The music clock right now, without changing anything. */
  now(state, ctxTime, page) {
    if (this.lost || this.goodNow == null) return (this.goodNow ?? 0) + (page - this.goodPage);
    return ctxTime + this.offset;
  }
}
