import { describe, it, expect } from 'vitest';
import { createMusic } from '../../src/audio/index.js';

const HOP = 0.02;
const COZY_BPM = 104;
const DISCO_BPM = 120;

/** An engine on a hand-wound clock: no timers, no sound. */
function make() {
  const clock = { t: 100 };
  const music = createMusic({ clock: () => clock.t, timers: false });
  const run = (seconds) => { const end = clock.t + seconds; while (clock.t < end) { clock.t += HOP; music.update(); } };
  return { music, clock, run };
}

describe('createMusic (silent clock, before any sound)', () => {
  it('starts on the default vibe with the beat clock already running', () => {
    const { music, run } = make();
    expect(music.vibe).toBe('cozy');
    expect(music.bpm).toBe(COZY_BPM);
    expect(music.beats).toBe(0);
    run(60 / COZY_BPM * 8);
    expect(music.beats).toBeCloseTo(8, 1);
    expect(music.started).toBe(false);
  });

  it('calls onBeat and onBar on time and in order', () => {
    const { music, run } = make();
    const beats = [];
    const bars = [];
    music.onBeat((e) => beats.push(e));
    music.onBar((e) => bars.push(e));
    run(60 / COZY_BPM * 9.5);
    expect(beats.map((e) => e.beat)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(beats.map((e) => e.beatInBar)).toEqual([0, 1, 2, 3, 0, 1, 2, 3, 0, 1]);
    expect(bars.map((e) => e.bar)).toEqual([0, 1, 2]);
    expect(bars.every((e) => e.vibe === 'cozy')).toBe(true);
  });

  it('fires a callback no earlier than its beat and at most one hop late', () => {
    const { music, clock } = make();
    const seen = [];
    music.onBeat((e) => seen.push({ beat: e.beat, at: music.beats }));
    for (let i = 0; i < 600; i++) { clock.t += HOP; music.update(); }
    for (const s of seen) {
      expect(s.at).toBeGreaterThanOrEqual(s.beat);
      expect(s.at - s.beat).toBeLessThan((HOP * DISCO_BPM) / 60 + 0.01);
    }
  });

  it('changes vibe on a bar line and keeps the beat count running', () => {
    const { music, run } = make();
    const log = [];
    music.onBeat((e) => log.push(e.beat));
    const events = [];
    music.on('transition', (e) => events.push(['transition', e]));
    music.onVibe((e) => events.push(['vibe', e]));
    run(2.5);
    const before = music.beats;
    const plan = music.setVibe('disco');
    expect(plan.startBeat % 4).toBe(0);
    expect(plan.landBeat).toBe(plan.startBeat + 4);
    expect(plan.startBeat).toBeGreaterThanOrEqual(before);
    expect(plan.startBeat - before).toBeLessThanOrEqual(4.5);
    expect(music.vibe).toBe('cozy');
    expect(music.targetVibe).toBe('disco');
    let prev = music.beats;
    for (let i = 0; i < 400; i++) {
      run(HOP);
      const b = music.beats;
      expect(b).toBeGreaterThan(prev);
      expect(b - prev).toBeLessThan((HOP * 2 * DISCO_BPM) / 60);
      prev = b;
    }
    expect(music.vibe).toBe('disco');
    expect(music.bpm).toBe(DISCO_BPM);
    expect(music.song.title).toBe('Mirrorball Go-Round');
    expect(music.song.titleZh).toBe('镜球转呀转');
    // Every beat was announced exactly once.
    expect(log).toEqual(log.map((_, i) => i));
    expect(events.map((e) => e[0])).toEqual(['transition', 'vibe']);
    expect(events[0][1]).toMatchObject({ from: 'cozy', to: 'disco', beat: plan.startBeat, landBeat: plan.landBeat });
    expect(events[0][1].seconds).toBeCloseTo(plan.seconds, 9);
    expect(events[1][1]).toMatchObject({ from: 'cozy', to: 'disco', beat: plan.landBeat });
  });

  it('picking a second song during the transition: one announcement per change the music really makes, in order', () => {
    const { music, run } = make();
    const log = [];
    music.on('transition', (e) => log.push(`T ${e.from}>${e.to}`));
    music.onVibe((e) => log.push(`V ${e.to}`));
    const first = music.setVibe('disco');
    run(music.secondsUntilBeat(first.startBeat + 1));
    expect(music.setVibe('ocean')).toBeNull();
    expect(music.targetVibe).toBe('ocean');
    run(12);
    expect(log).toEqual(['T cozy>disco', 'V disco', 'T disco>ocean', 'V ocean']);
    expect(music.vibe).toBe('ocean');
  });

  it('every transition announcement is followed by its landing exactly `seconds` later, on a bar line', () => {
    const { music, clock, run } = make();
    const seen = [];
    music.on('transition', (e) => seen.push({ ...e, at: clock.t }));
    music.onVibe((e) => seen.push({ ...e, landed: true, at: clock.t }));
    const first = music.setVibe('disco');
    run(music.secondsUntilBeat(first.startBeat + 2));
    music.setVibe('starlight');
    run(14);
    const pairs = [[seen[0], seen[1]], [seen[2], seen[3]]];
    for (const [t, v] of pairs) {
      expect(v.landed).toBe(true);
      expect(v.to).toBe(t.to);
      expect(v.beat).toBe(t.landBeat);
      expect(v.beat % 4).toBe(0);
      // Within the 50 ms the room is allowed (callbacks arrive at most one clock hop late).
      expect(Math.abs((v.at - t.at) - t.seconds)).toBeLessThan(0.05);
    }
  });

  it('changing your mind back before the transition starts: nothing is announced and nothing changes', () => {
    const { music, run } = make();
    const log = [];
    music.on('transition', (e) => log.push(`T ${e.to}`));
    music.onVibe((e) => log.push(`V ${e.to}`));
    run(0.4);
    expect(music.setVibe('disco')).not.toBeNull();
    expect(music.setVibe('cozy')).toBeNull();
    run(10);
    expect(log).toEqual([]);
    expect(music.vibe).toBe('cozy');
    expect(music.bpm).toBe(COZY_BPM);
  });

  it('replacing the plan before the transition starts announces only the song that is really coming', () => {
    const { music, run } = make();
    const log = [];
    music.on('transition', (e) => log.push(`T ${e.from}>${e.to}`));
    music.onVibe((e) => log.push(`V ${e.to}`));
    run(0.4);
    music.setVibe('disco');
    music.setVibe('ocean');
    run(10);
    expect(log).toEqual(['T cozy>ocean', 'V ocean']);
  });

  it('whatever is clicked, however fast, the last announced vibe is the one playing', () => {
    const { music, run } = make();
    let room = music.vibe;
    music.on('transition', (e) => { room = `→${e.to}`; });
    music.onVibe((e) => { room = e.to; });
    const picks = ['disco', 'ocean', 'cozy', 'starlight', 'disco', 'cozy', 'ocean', 'ocean', 'starlight', 'cozy', 'disco'];
    picks.forEach((id, i) => { music.setVibe(id); run(0.13 + (i % 4) * 0.71); });
    run(15);
    expect(room).toBe(music.vibe);
    expect(music.vibe).toBe(music.targetVibe);
    expect(music.vibe).toBe('disco');
  });

  it('a change with no transition bar announces only the landing', () => {
    const { music, run } = make();
    const log = [];
    music.on('transition', () => log.push('T'));
    music.onVibe((e) => log.push(`V ${e.to}`));
    music.setVibe('disco', { bars: 0 });
    run(5);
    expect(log).toEqual(['V disco']);
  });

  it('tempo glides during the transition bar', () => {
    const { music, run } = make();
    const plan = music.setVibe('disco');
    run(music.secondsUntilBeat(plan.startBeat + 2));
    expect(music.bpm).toBeGreaterThan(COZY_BPM);
    expect(music.bpm).toBeLessThan(DISCO_BPM);
  });

  it('setVibe to the current vibe does nothing; an unknown vibe throws', () => {
    const { music } = make();
    expect(music.setVibe('cozy')).toBeNull();
    expect(() => music.setVibe('polka')).toThrow();
  });

  it('helps line things up with the grid', () => {
    const { music, run } = make();
    run(60 / COZY_BPM * 5.3);
    expect(music.nextBeat()).toBe(6);
    expect(music.nextBar()).toBe(8);
    expect(music.nextBar(4)).toBe(12);
    expect(music.secondsUntilBeat(8)).toBeCloseTo((8 - music.beats) * 60 / COZY_BPM, 6);
    expect(music.beatSec).toBeCloseTo(60 / COZY_BPM, 9);
  });

  it('survives a long sleep (hidden tab): jumps ahead, stays on the grid', () => {
    const { music, clock, run } = make();
    const beats = [];
    music.onBeat((e) => beats.push(e.beat));
    run(1);
    clock.t += 300;
    music.update();
    run(1);
    expect(music.beats).toBeCloseTo((302 * COZY_BPM) / 60, 0);
    // No burst of hundreds of stale callbacks.
    expect(beats.length).toBeLessThan(12);
  });

  it('effects and voices are silent no-ops before start(), and never throw', () => {
    const { music } = make();
    expect(music.sfx.play('hit', { index: 0 })).toBeNull();
    expect(music.sfx.play('gift')).toBeNull();
    expect(music.voice.say('shy', 'hello')).toBeNull();
    expect(music.stream()).toBeNull();
    music.setMuted(true);
    expect(music.muted).toBe(true);
  });

  it('clamps intensity and manages the choir', () => {
    const { music } = make();
    music.setIntensity(9);
    expect(music.intensity).toBe(3);
    music.setIntensity(-1);
    expect(music.intensity).toBe(0);
    music.addFriend('shy', 'a');
    music.addFriend('shy', 'a');
    music.addFriend('lively', 'b');
    expect(music.choir.map((m) => m.seed)).toEqual(['a', 'b']);
    expect(music.choir.every((m) => m.fresh)).toBe(true);
    music.setChoir([{ personality: 'shy', seed: 'a' }, { personality: 'bouncy', seed: 'c' }]);
    expect(music.choir.map((m) => m.fresh)).toEqual([false, true]);
    music.setChoir(Array.from({ length: 20 }, (_, i) => ({ personality: 'shy', seed: `s${i}` })));
    expect(music.choir.length).toBe(6);
  });

  it('a listener can stop listening, and a failing listener does not stop the others', () => {
    const { music, run } = make();
    let a = 0;
    let b = 0;
    const off = music.onBeat(() => { a++; });
    music.onBeat(() => { throw new Error('boom'); });
    music.onBeat(() => { b++; });
    const error = console.error;
    console.error = () => {};
    run(1.5);
    off();
    const seen = a;
    run(1.5);
    console.error = error;
    expect(a).toBe(seen);
    expect(b).toBeGreaterThan(a);
  });
});
