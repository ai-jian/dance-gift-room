/**
 * Measures what a move looks like, by playing it once on a hidden
 * human-proportioned rig and reading the same dance features the soft bodies
 * use. The numbers feed `tagMoves` in rules.js, which turns them into the
 * tags players see (small / big, spins, hops, hands up).
 */
import { Driver } from '../creatures/creature.js';

/**
 * @param {import('./library.js').DanceLibrary} library Loaded library.
 * @param {string[]} ids Moves to measure.
 * @param {object} morphCfg `config.morph` (feature smoothing).
 * @param {number} hz Samples per second.
 * @returns {{id: string, size: number, spin: number, hop: number, arms: number}[]}
 */
export function measureMoves(library, ids, morphCfg, hz) {
  const driver = new Driver(library, morphCfg);
  const out = [];
  for (const id of ids) {
    const seg = library.highlight(id);
    driver.setClips([library.clip(seg, 'driver', driver)]);
    const dt = 1 / hz;
    let n = 0, hand = 0, bounceAbs = 0, raise = 0, yawMin = Infinity, yawMax = -Infinity;
    const bounces = [];
    for (let t = 0; t < seg.length - dt; t += dt) {
      const f = driver.sample([{ index: 0, localTime: t, weight: 1 }], dt);
      if (t < 0.5) continue; // let the feature filters settle
      n++;
      hand += f.handSpeed; bounceAbs += Math.abs(f.bounce); raise += f.raise;
      bounces.push(f.bounce);
      yawMin = Math.min(yawMin, f.yaw); yawMax = Math.max(yawMax, f.yaw);
    }
    bounces.sort((a, b) => a - b);
    out.push({
      id,
      size: hand / n + (bounceAbs / n) * 3,
      spin: yawMax - yawMin,
      hop: bounces[Math.floor(bounces.length * 0.9)] ?? 0,
      arms: raise / n,
    });
  }
  return out;
}
