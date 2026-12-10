import { describe, it, expect } from 'vitest';
import { ClockGuard } from '../../src/audio/guard.js';
import mix from '../../src/audio/mix.json';

const CFG = mix.recover;
const TICK = 0.025;

/** A guard locked at music time 100, audio time 5, page time 50. */
function locked() {
  const guard = new ClockGuard(CFG);
  guard.lock(100, 5, 50);
  return guard;
}

/** Feeds readings for `seconds`; `ctxRate` is how fast the audio clock moves (1 = healthy, 0 = stopped). */
function feed(guard, from, seconds, state, ctxRate) {
  let last = null;
  const flags = { resume: 0, rebuild: 0, recovered: 0 };
  for (let t = TICK; t <= seconds + 1e-9; t += TICK) {
    last = guard.read(state, from.ctx + t * ctxRate, from.page + t);
    for (const k of Object.keys(flags)) if (last[k]) flags[k]++;
  }
  return { last, flags, at: { ctx: from.ctx + seconds * ctxRate, page: from.page + seconds } };
}

describe('the beat clock survives the browser stopping the sound', () => {
  it('follows the audio clock while it is healthy', () => {
    const guard = locked();
    const { last, flags } = feed(guard, { ctx: 5, page: 50 }, 3, 'running', 1);
    expect(last.now).toBeCloseTo(103, 6);
    expect(last.lost).toBe(false);
    expect(flags).toEqual({ resume: 0, rebuild: 0, recovered: 0 });
  });

  it('a suspended audio clock: the beat clock carries on by the page timer and resume is asked for about once a second', () => {
    const guard = locked();
    const { last, flags } = feed(guard, { ctx: 5, page: 50 }, 3, 'suspended', 0);
    expect(last.lost).toBe(true);
    expect(last.now).toBeCloseTo(103, 6);
    expect(flags.resume).toBeGreaterThanOrEqual(3);
    expect(flags.resume).toBeLessThanOrEqual(4);
    // A suspended clock needs the browser's permission, not a new output.
    expect(flags.rebuild).toBe(0);
  });

  it('the same for an interrupted audio clock', () => {
    const guard = locked();
    const { last, flags } = feed(guard, { ctx: 5, page: 50 }, 6, 'interrupted', 0);
    expect(last.lost).toBe(true);
    expect(last.now).toBeCloseTo(106, 6);
    expect(flags.rebuild).toBe(0);
  });

  it('when sound returns the clock is continuous: no jump back, no jump ahead', () => {
    const guard = locked();
    const away = feed(guard, { ctx: 5, page: 50 }, 7, 'suspended', 0);
    const back = feed(guard, away.at, 2, 'running', 1);
    expect(back.flags.recovered).toBe(1);
    expect(back.last.lost).toBe(false);
    expect(back.last.now).toBeCloseTo(109, 1);
    expect(guard.recoveries).toBe(1);
    // And it is the audio clock again: the offset maps audio time to music time.
    expect(back.at.ctx + guard.offset).toBeCloseTo(back.last.now, 6);
  });

  it('a clock that says "running" but stands still is noticed, and replaced if it stays dead', () => {
    const guard = locked();
    const short = feed(guard, { ctx: 5, page: 50 }, CFG.stallSec - 0.1, 'running', 0);
    expect(short.last.lost).toBe(false);
    const long = feed(guard, short.at, CFG.rebuildSec + 1, 'running', 0);
    expect(long.last.lost).toBe(true);
    expect(long.flags.rebuild).toBeGreaterThan(0);
    expect(long.last.now).toBeCloseTo(100 + CFG.stallSec - 0.1 + CFG.rebuildSec + 1, 1);
  });

  it('a page that froze for a second (audio kept playing) is not mistaken for lost sound', () => {
    const guard = locked();
    feed(guard, { ctx: 5, page: 50 }, 1, 'running', 1);
    const r = guard.read('running', 7.5, 52.5);
    expect(r.lost).toBe(false);
    expect(r.now).toBeCloseTo(102.5, 6);
  });

  it('two readings in the same instant do not count as a stopped clock', () => {
    const guard = locked();
    guard.read('running', 5.1, 50.1);
    expect(guard.read('running', 5.1, 50.1).lost).toBe(false);
  });

  it('a closed audio output is replaced', () => {
    const guard = locked();
    const { flags } = feed(guard, { ctx: 5, page: 50 }, CFG.rebuildSec + 0.5, 'closed', 0);
    expect(flags.rebuild).toBeGreaterThan(0);
    expect(flags.resume).toBe(0);
  });
});

describe('scheduler settings', () => {
  it('notes are sent far enough ahead to cover a one-second page freeze, and nothing is sent ahead without sound', () => {
    expect(mix.scheduler.lookaheadSec).toBeGreaterThanOrEqual(1);
    expect(mix.scheduler.silentLookaheadSec).toBeLessThanOrEqual(0.15);
    expect(mix.scheduler.hiddenLookaheadSec).toBeGreaterThan(mix.scheduler.lookaheadSec);
  });

  it('coming back to the page never waits longer than a beat of the slowest song', () => {
    expect(mix.away.maxWaitSec).toBeLessThanOrEqual(60 / 88 + 0.1);
  });
});
