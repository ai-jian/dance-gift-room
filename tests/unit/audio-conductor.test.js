import { describe, it, expect } from 'vitest';
import { Conductor } from '../../src/audio/conductor.js';

const COZY = 104;
const DISCO = 120;
const STAR = 88;
const STEPS_PER_BAR = 16;
const make = () => new Conductor({ vibe: 'cozy', bpm: COZY, time: 0 });
const barTime = (bpm, bars) => (bars * 240) / bpm;

/** Runs the conductor like the live scheduler does: small hops with a little lookahead. */
function run(c, from, to, each, lookahead = 0.2, hop = 0.025) {
  const steps = [];
  for (let now = from; now < to; now += hop) {
    for (const s of c.advance(now + lookahead)) steps.push(s);
    each?.(now, steps);
  }
  return steps;
}

describe('Conductor', () => {
  it('hands out every 16th step once, in order, on the grid', () => {
    const c = make();
    const steps = run(c, 0, 5);
    steps.forEach((s, i) => {
      expect(s.step).toBe(i);
      expect(s.time).toBeCloseTo((i * 15) / COZY, 9);
      expect(s.stepInBar).toBe(i % STEPS_PER_BAR);
      expect(s.bar).toBe(Math.floor(i / STEPS_PER_BAR));
      expect(s.vibe).toBe('cozy');
    });
    expect(steps.length).toBeGreaterThan(30);
  });

  it('lands a new vibe on a bar line, one transition bar after the next bar line', () => {
    const c = make();
    let plan = null;
    const steps = run(c, 0, 12, (now) => { if (!plan && now >= 3) plan = c.requestVibe('disco', DISCO, 1); });
    const nextBarAtRequest = Math.ceil((3 + 0.2) / barTime(COZY, 1));
    expect(plan.startBar).toBe(nextBarAtRequest);
    expect(plan.landBar).toBe(nextBarAtRequest + 1);
    expect(plan.landBeat % 4).toBe(0);
    const landing = steps.filter((s) => s.landing);
    expect(landing).toHaveLength(1);
    expect(landing[0].stepInBar).toBe(0);
    expect(landing[0].bar).toBe(plan.landBar);
    expect(landing[0].from).toBe('cozy');
    expect(landing[0].vibe).toBe('disco');
    expect(landing[0].songBar).toBe(0);
    expect(landing[0].time).toBeCloseTo(plan.landTime, 9);
    // Every step of the transition bar is flagged, and belongs to the old song.
    const trans = steps.filter((s) => s.transition);
    expect(trans).toHaveLength(STEPS_PER_BAR);
    expect(trans.every((s) => s.vibe === 'cozy' && s.bar === plan.startBar && s.transition.to === 'disco')).toBe(true);
  });

  it('never breaks the step or beat count across a change', () => {
    const c = make();
    let asked = 0;
    const steps = run(c, 0, 30, (now) => {
      if (asked === 0 && now >= 2) { c.requestVibe('disco', DISCO); asked++; }
      if (asked === 1 && now >= 12) { c.requestVibe('starlight', STAR); asked++; }
      if (asked === 2 && now >= 22) { c.requestVibe('cozy', COZY); asked++; }
    });
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].step).toBe(steps[i - 1].step + 1);
      expect(steps[i].beat).toBeCloseTo(steps[i - 1].beat + 0.25, 12);
      expect(steps[i].time).toBeGreaterThan(steps[i - 1].time);
      // Step lengths change smoothly: never by more than a few percent from one to the next.
      if (i > 1) expect(Math.abs(steps[i].dur / steps[i - 1].dur - 1)).toBeLessThan(0.03);
    }
    expect(steps.filter((s) => s.landing).map((s) => s.vibe)).toEqual(['disco', 'starlight', 'cozy']);
    expect(c.tempo.finalBpm).toBe(COZY);
  });

  it('glides the tempo across the transition bar and holds the new tempo after it', () => {
    const c = make();
    const plan = c.requestVibe('disco', DISCO, 1);
    const steps = c.advance(60);
    const bpmOf = (bar, step) => steps.find((s) => s.bar === bar && s.stepInBar === step).bpm;
    expect(bpmOf(plan.startBar, 0)).toBeCloseTo(COZY, 6);
    expect(bpmOf(plan.startBar, 8)).toBeGreaterThan(COZY);
    expect(bpmOf(plan.startBar, 8)).toBeLessThan(DISCO);
    expect(bpmOf(plan.landBar, 0)).toBeCloseTo(DISCO, 6);
    expect(bpmOf(plan.landBar + 3, 5)).toBe(DISCO);
  });

  it('with no transition bar, lands on the very next bar line', () => {
    const c = make();
    c.advance(1);
    const plan = c.requestVibe('disco', DISCO, 0);
    expect(plan.landBar).toBe(plan.startBar);
    expect(plan.landBar).toBe(Math.ceil(c.nextStep / STEPS_PER_BAR));
    const steps = c.advance(20);
    expect(steps.some((s) => s.transition)).toBe(false);
    expect(steps.find((s) => s.landing).bar).toBe(plan.landBar);
  });

  it('counts each song from its own landing bar', () => {
    const c = make();
    const plan = c.requestVibe('disco', DISCO, 1);
    const steps = c.advance(40);
    for (const s of steps.filter((x) => x.vibe === 'disco')) expect(s.songBar).toBe(s.bar - plan.landBar);
  });

  it('asking for the current vibe changes nothing', () => {
    const c = make();
    expect(c.requestVibe('cozy', COZY)).toBeNull();
    expect(c.advance(30).every((s) => s.vibe === 'cozy' && !s.transition)).toBe(true);
  });

  it('a second request before the transition starts replaces the first', () => {
    const c = make();
    c.advance(0.5);
    c.requestVibe('disco', DISCO);
    const plan = c.requestVibe('starlight', STAR);
    expect(plan).not.toBeNull();
    const steps = c.advance(40);
    expect(steps.filter((s) => s.landing).map((s) => s.vibe)).toEqual(['starlight']);
    expect(c.tempo.finalBpm).toBe(STAR);
  });

  it('changing your mind back before the transition starts cancels it', () => {
    const c = make();
    c.advance(0.5);
    c.requestVibe('disco', DISCO);
    expect(c.requestVibe('cozy', COZY)).toBeNull();
    const steps = c.advance(30);
    expect(steps.some((s) => s.landing || s.transition)).toBe(false);
    expect(steps[steps.length - 1].bpm).toBe(COZY);
    expect(c.targetVibe).toBe('cozy');
  });

  it('a request during the transition bar is queued and carried out next', () => {
    const c = make();
    const first = c.requestVibe('disco', DISCO);
    c.advance(first.startTime + 0.3);
    expect(c.requestVibe('starlight', STAR)).toBeNull();
    expect(c.targetVibe).toBe('starlight');
    const steps = c.advance(60);
    const landings = steps.filter((s) => s.landing);
    expect(landings.map((s) => s.vibe)).toEqual(['disco', 'starlight']);
    expect(landings.every((s) => s.stepInBar === 0)).toBe(true);
    // The queued change starts on the bar after the first landing, so disco plays one bar and one transition bar.
    expect(landings[1].bar - landings[0].bar).toBe(2);
  });

  it('skipping ahead after a long sleep still reports the landings it passed', () => {
    const c = make();
    c.requestVibe('disco', DISCO);
    const passed = c.skipTo(100);
    expect(passed).toHaveLength(1);
    expect(passed[0].vibe).toBe('disco');
    expect(c.current.vibe).toBe('disco');
    expect(c.timeOfStep(c.nextStep)).toBeGreaterThanOrEqual(100);
  });
});
