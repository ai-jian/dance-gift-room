import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { readSentence, judgeWish, guessMeaning, DESTINATIONS } from '../../src/game/reading.js';

const content = JSON.parse(fs.readFileSync(new URL('../../src/data/content.json', import.meta.url), 'utf8'));
const thing = (id) => content.things.find((t) => t.id === id);
const read = (...ids) => readSentence(ids.map(thing), content);

describe('readSentence', () => {
  it('reads an empty console as home', () => {
    expect(read().destination).toBe('home');
  });
  it('reads keys alone as the corridor', () => {
    expect(read('keys').destination).toBe('corridor');
  });
  it('lets every destination be reached with home things alone', () => {
    const home = content.things.filter((t) => t.foundIn === 'home').map((t) => t.id);
    const reached = new Set();
    for (const a of home) { reached.add(read(a).destination); for (const b of home) if (a < b) reached.add(read(a, b).destination); }
    for (const d of DESTINATIONS) expect(reached, d).toContain(d);
  });
  it('gives every secret pair its own place and reading', () => {
    for (const p of content.pairs) {
      const r = read(...p.things);
      expect(r.destination, p.things.join('+')).toBe(p.place);
      expect(r.pair?.readingZh).toBe(p.readingZh);
    }
  });
  it('sends a sentence nobody understands to the unnamed place', () => {
    const vague = { id: 'made-1', affinity: Object.fromEntries(DESTINATIONS.map((d) => [d, 0.1])) };
    expect(readSentence([vague], content).destination).toBe('unnamed');
  });
  it('has no single thing that wins every destination', () => {
    for (const t of content.things) {
      const wins = DESTINATIONS.filter((d) => content.things.every((o) => o === t || t.affinity[d] > o.affinity[d]));
      expect(wins.length, t.id).toBeLessThan(DESTINATIONS.length);
    }
  });
});

describe('judgeWish', () => {
  it('gives every wish at least three granting things, one from another place', () => {
    for (const w of content.wishes) {
      const granting = content.things.filter((t) => judgeWish(t, w).verdict === 'granted');
      expect(granting.length, w.place).toBeGreaterThanOrEqual(3);
      expect(granting.some((t) => t.foundIn !== 'home'), w.place).toBe(true);
    }
  });
  it('lets the first wish be granted with a home thing', () => {
    const w = content.wishes.find((x) => x.place === 'laundromat');
    expect(content.things.some((t) => t.foundIn === 'home' && judgeWish(t, w).verdict === 'granted')).toBe(true);
  });
  it('uses the fit carried by a made thing', () => {
    const w = content.wishes[0];
    expect(judgeWish({ id: 'made-1', fit: { [w.place]: 0.99 } }, w).verdict).toBe('granted');
    expect(judgeWish({ id: 'made-2', fit: { [w.place]: 0.0 } }, w).verdict).toBe('far');
  });
});

describe('guessMeaning', () => {
  it('borrows meaning from the nearest known thing', () => {
    const g = guessMeaning('a rusty kettle', content);
    expect(g.nearest).toBe('kettle');
    for (const d of DESTINATIONS) expect(g.affinity[d]).toBeGreaterThanOrEqual(0);
  });
  it('gives unknown words a low affinity everywhere', () => {
    const g = guessMeaning('zzqx', content);
    expect(g.nearest).toBe(null);
    expect(Math.max(...Object.values(g.affinity))).toBeLessThan(content.tuning.unnamedThreshold);
  });
});
