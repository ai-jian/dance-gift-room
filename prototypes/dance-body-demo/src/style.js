// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Style filter shared by both bodies. "Stepped" plays the dance in held
 * poses at a low frame rate (stop-motion), which also hides splice seams;
 * exaggeration pushes motion further than the capture.
 */

export class StyleFilter {
  /** @param {{stepFps: number}} cfg */
  constructor(cfg) {
    this.stepFps = cfg.stepFps;
    this.stepped = false;
    this.exaggeration = 1;
    this.lastStep = -1;
  }

  /**
   * Maps continuous time to the time the bodies should show.
   * @param {number} time
   * @returns {{time: number, changed: boolean, dt: number}} `changed` is true when a new pose is due;
   *   `dt` is the time the pose advanced by.
   */
  sample(time, frameDt) {
    if (!this.stepped) {
      this.lastStep = -1;
      return { time, changed: true, dt: frameDt };
    }
    const step = Math.floor(time * this.stepFps);
    const changed = step !== this.lastStep;
    this.lastStep = step;
    return { time: step / this.stepFps, changed, dt: 1 / this.stepFps };
  }
}

/**
 * A pulse that peaks on each beat and decays before the next.
 * @param {number} beats Beats elapsed (fractional).
 */
export function beatPulse(beats) {
  const f = beats - Math.floor(beats);
  return Math.exp(-f * 9);
}
