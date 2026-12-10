/**
 * The dance library: loads the mocap files named in `config.dances`, and
 * hands out prepared clips per rig. Clips are cached by (dance, segment, rig
 * kind) because every chibi body shares one set of proportions, as does
 * every human-proportioned driver.
 */
import { loadDance, prepareSegment } from './mocap.js';

const LOCAL = import.meta.glob('../../assets/mocap/*.bvh', { query: '?url', import: 'default', eager: true });
const REQUIRED_BONES = ['Hips', 'LowerBack', 'Neck1', 'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightHand'];

export class DanceLibrary {
  /**
   * @param {object[]} dances `config.dances`
   * @param {{travelHighPassSec: number, horizontalGain: number}} playback `config.playback`
   */
  constructor(dances, playback) {
    this.meta = new Map(dances.map((d) => [d.id, d]));
    this.playback = playback;
    this.data = new Map();
    this.clips = new Map();
  }

  /** Url of a bundled dance file. */
  url(id) {
    const file = this.meta.get(id)?.file;
    const hit = Object.entries(LOCAL).find(([k]) => k.endsWith(`/${file}`));
    return hit ? hit[1] : null;
  }

  /**
   * Loads every bundled dance.
   * @param {(done: number, total: number) => void} [onProgress] Counted in files.
   */
  async loadAll(onProgress) {
    // several dances are cut from the same recording: each file is fetched and parsed once
    const byUrl = new Map();
    for (const id of this.meta.keys()) { const url = this.url(id); byUrl.set(url, [...(byUrl.get(url) ?? []), id]); }
    let done = 0;
    await Promise.all([...byUrl].map(async ([url, ids]) => {
      const data = await loadDance(url);
      for (const id of ids) this.data.set(id, data);
      onProgress?.(++done, byUrl.size);
    }));
  }

  /**
   * Adds a dance from outside the bundle (a V2Fun motion file). It must use
   * the same joint names as the bundled dances; otherwise this throws and
   * the caller keeps its stand-in.
   * @param {object} meta Same shape as a `config.dances` entry (start/length optional).
   * @param {string} url BVH url.
   */
  async loadExternal(meta, url) {
    const data = await loadDance(url);
    const names = new Set(data.skeleton.bones.map((b) => b.name));
    const missing = REQUIRED_BONES.filter((n) => !names.has(n));
    if (missing.length) throw new Error(`motion uses other joint names (missing ${missing.join(', ')})`);
    const length = Math.min(meta.length ?? 7, data.clip.duration - 0.2);
    this.meta.set(meta.id, { tags: [], energy: 0.6, owner: 'library', start: 0.1, ...meta, length });
    this.data.set(meta.id, data);
  }

  /** Skeleton used as the topology for every rig. */
  get skeleton() { return this.data.values().next().value.skeleton; }

  /** Leg length of the reference performer (for building drivers). */
  get legLength() { return this.data.values().next().value.legLength; }

  /** The default segment of a dance (its highlight). */
  highlight(id) {
    const d = this.meta.get(id);
    return { dance: id, start: d.start, length: d.length };
  }

  /**
   * A prepared clip.
   * @param {{dance: string, start: number, length: number}} segment
   * @param {string} rigKind Cache key for the rig's proportions ('chibi' or 'driver').
   * @param {{legLength: number, hipHeight: number}} rig
   */
  clip(segment, rigKind, rig) {
    const key = `${segment.dance}@${segment.start}+${segment.length}:${rigKind}`;
    let c = this.clips.get(key);
    if (!c) {
      c = prepareSegment(this.data.get(segment.dance), segment, rig, this.playback.travelHighPassSec, this.playback.horizontalGain);
      this.clips.set(key, c);
    }
    return c;
  }
}
