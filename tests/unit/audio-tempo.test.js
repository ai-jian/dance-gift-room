import { describe, it, expect } from 'vitest';
import { TempoMap } from '../../src/audio/tempo.js';

const COZY = 104;
const DISCO = 120;
const STAR = 88;

describe('TempoMap', () => {
  it('counts beats at a steady tempo', () => {
    const m = new TempoMap(120, 0, 0);
    expect(m.beatAt(1)).toBeCloseTo(2, 10);
    expect(m.timeAt(8)).toBeCloseTo(4, 10);
    expect(m.bpmAt(3)).toBe(120);
  });

  it('starts at the time and beat it is given', () => {
    const m = new TempoMap(COZY, 10, 4);
    expect(m.beatAt(10)).toBe(4);
    expect(m.timeAt(4)).toBe(10);
  });

  it('keeps the beat count continuous through a glide', () => {
    const m = new TempoMap(COZY);
    const { startTime, endTime, endBeat } = m.changeAt(DISCO, 8, 4);
    expect(endBeat).toBe(12);
    expect(m.beatAt(startTime)).toBeCloseTo(8, 9);
    expect(m.beatAt(endTime)).toBeCloseTo(12, 9);
    // A glide of 4 beats lasts 4 beats at the average tempo.
    expect(endTime - startTime).toBeCloseTo((4 * 60) / ((COZY + DISCO) / 2), 9);
    let prev = -Infinity;
    for (let t = startTime - 1; t < endTime + 1; t += 0.01) {
      const b = m.beatAt(t);
      expect(b).toBeGreaterThan(prev);
      // No step in the beat count is bigger than the fastest tempo allows.
      if (prev > -Infinity) expect(b - prev).toBeLessThan((DISCO / 60) * 0.01 + 1e-9);
      prev = b;
    }
  });

  it('glides the tempo in a straight line and lands exactly on the new one', () => {
    const m = new TempoMap(COZY);
    const { startTime, endTime } = m.changeAt(STAR, 16, 4);
    expect(m.bpmAt(startTime)).toBeCloseTo(COZY, 9);
    expect(m.bpmAt((startTime + endTime) / 2)).toBeCloseTo((COZY + STAR) / 2, 9);
    expect(m.bpmAt(endTime + 5)).toBe(STAR);
    expect(m.finalBpm).toBe(STAR);
  });

  it('timeAt is the inverse of beatAt everywhere, including inside glides', () => {
    const m = new TempoMap(COZY);
    m.changeAt(DISCO, 8, 4);
    m.changeAt(STAR, 24, 4);
    m.changeAt(COZY, 40, 0);
    for (let b = 0; b < 60; b += 0.37) expect(m.beatAt(m.timeAt(b))).toBeCloseTo(b, 8);
  });

  it('changes at once when no glide is asked for', () => {
    const m = new TempoMap(100);
    const { startTime, endTime } = m.changeAt(50, 10, 0);
    expect(endTime).toBe(startTime);
    expect(m.beatAt(startTime + 1.2)).toBeCloseTo(11, 9);
  });

  it('forgets a planned change when a new one replaces it', () => {
    const m = new TempoMap(COZY);
    m.changeAt(DISCO, 8, 4);
    m.changeAt(STAR, 8, 4);
    expect(m.finalBpm).toBe(STAR);
    expect(m.beatAt(m.timeAt(12))).toBeCloseTo(12, 9);
    m.clearFrom(8);
    expect(m.finalBpm).toBe(COZY);
    expect(m.timeAt(16)).toBeCloseTo((16 * 60) / COZY, 9);
  });

  it('shifting the map in time leaves the beat count alone', () => {
    const m = new TempoMap(COZY);
    m.changeAt(DISCO, 8, 4);
    const before = m.beatAt(7.3);
    m.shift(100);
    expect(m.beatAt(107.3)).toBeCloseTo(before, 9);
  });

  it('pruning old stretches does not change later answers', () => {
    const m = new TempoMap(COZY);
    m.changeAt(DISCO, 8, 4);
    m.changeAt(STAR, 24, 4);
    const t = m.timeAt(40);
    m.prune(t);
    expect(m.segments.length).toBe(1);
    expect(m.beatAt(t + 1)).toBeCloseTo(40 + STAR / 60, 9);
  });
});
