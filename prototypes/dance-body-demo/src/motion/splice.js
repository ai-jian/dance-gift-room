// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * A looping playlist of dance segments with crossfades between neighbours.
 * It does not own any animation: it answers "at time T, which segments play,
 * at what local time and weight", and both bodies apply that answer, so they
 * stay in lockstep. The same mechanism splices moves for the future
 * director mode.
 */

const smoothstep = (u) => {
  const t = Math.min(1, Math.max(0, u));
  return t * t * (3 - 2 * t);
};

export class Sequencer {
  /**
   * @param {{duration: number, label: string}[]} entries Playlist, in order (loops back to the first).
   * @param {number} crossfade Overlap between neighbouring entries, in seconds.
   */
  constructor(entries, crossfade) {
    this.entries = entries;
    this.crossfade = Math.min(crossfade, ...entries.map((e) => e.duration * 0.45));
    this.starts = [];
    let s = 0;
    for (const e of entries) { this.starts.push(s); s += e.duration - this.crossfade; }
    this.cycle = s;
  }

  /**
   * Samples the playlist.
   * @param {number} time Global time in seconds.
   * @returns {{index: number, localTime: number, weight: number}[]} 1 or 2 active entries; weights sum to 1.
   */
  sample(time) {
    const x = this.crossfade;
    const t = ((time % this.cycle) + this.cycle) % this.cycle;
    const out = [];
    this.entries.forEach((e, i) => {
      for (const k of [-1, 0, 1]) {
        const local = t - this.starts[i] + k * this.cycle;
        if (local >= 0 && local < e.duration) {
          const w = Math.min(smoothstep(local / x), smoothstep((e.duration - local) / x));
          out.push({ index: i, localTime: Math.min(local, e.duration - 1e-4), weight: w });
          break;
        }
      }
    });
    const sum = out.reduce((a, s) => a + s.weight, 0) || 1;
    for (const s of out) s.weight /= sum;
    return out;
  }

  /** Label of the entry with the largest weight at `time`. */
  labelAt(time) {
    const s = this.sample(time).sort((a, b) => b.weight - a.weight)[0];
    return s ? this.entries[s.index].label : '';
  }
}

/**
 * Applies a sequencer sample to one mixer's actions (one action per playlist entry).
 * Actions are paused and posed by hand so every rig shows exactly the same frame.
 * @param {import('three').AnimationMixer} mixer
 * @param {import('three').AnimationAction[]} actions
 * @param {{index: number, localTime: number, weight: number}[]} samples
 */
export function applySample(mixer, actions, samples) {
  for (const a of actions) a.setEffectiveWeight(0);
  for (const s of samples) {
    const a = actions[s.index];
    a.time = s.localTime;
    a.setEffectiveWeight(s.weight);
  }
  mixer.update(0);
}

/**
 * Creates paused, hand-posed actions for a list of clips on a rig root.
 * @param {import('three').AnimationMixer} mixer
 * @param {import('three').AnimationClip[]} clips
 */
export function createActions(mixer, clips) {
  return clips.map((clip) => {
    const a = mixer.clipAction(clip);
    a.play();
    a.paused = true;
    a.setEffectiveWeight(0);
    return a;
  });
}
