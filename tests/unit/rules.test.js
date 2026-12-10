import { describe, expect, it } from 'vitest';
import config from '../../src/config/game.json';
import {
  assignRoles, countHits, danceToTeach, encodeMove, hottest, parseMove, spreadOf, judgeResponse, likedTag, movesItLikes, personalityFrom, pickShown, popularity,
  rankDancesByText, repertoire, roomSlots, shapeKind, suggestBodyType, tagMoves,
} from '../../src/game/rules.js';

const P = config.personalities;
const R = config.response;
const TAGS = { tiptoe: ['small'], stomp: ['big', 'hop'], twirl: ['mid', 'spin'], reach: ['mid', 'arms'] };
const learn = (learner, teacher, move, created_at = '2026-12-10T10:00:00Z') => ({ learner, teacher, move, created_at });

describe('personality and body type', () => {
  it('gives a personality for each way of making a creature', () => {
    expect(personalityFrom('draw')).toBe('lively');
    expect(personalityFrom('shapes')).toBe('shy');
    expect(personalityFrom('photo')).toBe('curious');
  });

  it('reads a caption keyword before the silhouette', () => {
    expect(suggestBodyType({ caption: 'a small cat' }, { aspect: 1, fill: 0.78 })).toBe('quad');
  });

  it('falls back to the silhouette when the caption says nothing', () => {
    expect(suggestBodyType({ caption: '' }, { aspect: 1, fill: 0.78 })).toBe('morph');
    expect(shapeKind({ aspect: 2, fill: 0.7 })).toBe('long');
  });
});

describe('assignRoles', () => {
  const collage = [
    { kind: 'square', x: 256, y: 300, r: 110 },
    { kind: 'circle', x: 256, y: 120, r: 70 },
    { kind: 'circle', x: 110, y: 290, r: 42 },
    { kind: 'circle', x: 402, y: 290, r: 42 },
    { kind: 'square', x: 200, y: 455, r: 40 },
    { kind: 'square', x: 312, y: 455, r: 40 },
    { kind: 'eye', x: 240, y: 115, r: 18 },
    { kind: 'smile', x: 256, y: 330, r: 30 },
  ];

  it('makes the biggest piece the body and names the pieces around it', () => {
    expect(assignRoles(collage).map((s) => s.role)).toEqual(['body', 'head', 'armR', 'armL', 'legR', 'legL', 'head', 'body']);
  });

  it('keeps a role the player set by hand', () => {
    const roles = assignRoles([{ ...collage[0] }, { ...collage[1], role: 'armL' }]).map((s) => s.role);
    expect(roles).toEqual(['body', 'armL']);
  });

  it('treats a single piece as the body', () => {
    expect(assignRoles([{ kind: 'heart', x: 200, y: 200, r: 80 }])[0].role).toBe('body');
  });

  it('does not change the pieces passed in', () => {
    const input = [{ kind: 'circle', x: 256, y: 256, r: 90 }];
    assignRoles(input);
    expect(input[0].role).toBeUndefined();
  });
});

describe('tagMoves', () => {
  const measures = [
    { id: 'a', size: 0.2, spin: 0.1, hop: 0.01, arms: -0.9 },
    { id: 'b', size: 0.5, spin: 3.0, hop: 0.02, arms: -0.5 },
    { id: 'c', size: 0.9, spin: 0.3, hop: 0.2, arms: 0.3 },
  ];
  const cfg = { smallShare: 0.34, bigShare: 0.34, spinTop: 1, hopTop: 1, armsTop: 1 };

  it('ranks size against the other moves', () => {
    const tags = tagMoves(measures, cfg);
    expect(tags.a[0]).toBe('small');
    expect(tags.b[0]).toBe('mid');
    expect(tags.c[0]).toBe('big');
  });

  it('gives spin, hop and arms to the moves that have the most of each', () => {
    const tags = tagMoves(measures, cfg);
    expect(tags.b).toContain('spin');
    expect(tags.c).toEqual(['big', 'hop', 'arms']);
    expect(tags.a).toEqual(['small']);
  });

  it('leaves every taste in the game something to like among the bundled moves', () => {
    const fake = config.dances.map((d, i) => ({ id: d.id, size: i, spin: (i * 7) % 12, hop: (i * 5) % 12, arms: (i * 11) % 12 }));
    const all = Object.values(tagMoves(fake, config.traits)).flat();
    for (const p of Object.values(P)) expect(all).toContain(p.likes);
  });
});

describe('answering a dance', () => {
  it('knows what each personality likes, and treats unknown ones as lively', () => {
    expect(likedTag('shy', P)).toBe('small');
    expect(likedTag('spinny', P)).toBe('spin');
    expect(likedTag('someone-from-the-future', P)).toBe('big');
  });

  it('lists the known moves a resident would like', () => {
    expect(movesItLikes(['tiptoe', 'stomp', 'twirl'], TAGS, 'bouncy', P)).toEqual(['stomp']);
    expect(movesItLikes(['tiptoe'], TAGS, 'spinny', P)).toEqual([]);
  });

  it('counts a tap inside the window of a beat as a hit', () => {
    const taps = [8 + R.windowBeats * 0.9, 9 - R.windowBeats * 0.9, 10 + R.windowBeats * 1.5];
    expect(countHits(taps, 8, R)).toBe(2);
  });

  it('counts each beat once however many times it is tapped', () => {
    expect(countHits([8, 8.01, 8.02, 8.03], 8, R)).toBe(1);
  });

  it('makes friends when the move suits and the beat was kept', () => {
    const v = judgeResponse({ personality: 'shy', moveTags: TAGS.tiptoe, hits: R.needHits }, P, R);
    expect(v).toEqual({ ok: true, taste: true, rhythm: true, perfect: false });
  });

  it('calls it perfect only when every beat was hit', () => {
    expect(judgeResponse({ personality: 'shy', moveTags: TAGS.tiptoe, hits: R.perfectHits }, P, R).perfect).toBe(true);
  });

  it('refuses a move the resident does not like, however well timed', () => {
    const v = judgeResponse({ personality: 'shy', moveTags: TAGS.stomp, hits: R.perfectHits }, P, R);
    expect(v).toEqual({ ok: false, taste: false, rhythm: true, perfect: false });
  });

  it('refuses the right move off the beat', () => {
    const v = judgeResponse({ personality: 'lively', moveTags: TAGS.stomp, hits: R.needHits - 1 }, P, R);
    expect(v.ok).toBe(false);
    expect(v.taste).toBe(true);
  });
});

describe('moves spreading', () => {
  // a's twirl goes a → b → d; b's stomp goes to a and c
  const learns = [
    learn('b', 'a', 'twirl~a', '2026-12-09T23:00:00Z'),
    learn('c', 'a', 'twirl', '2026-12-10T09:00:00Z'),
    learn('a', 'b', 'stomp~b', '2026-12-10T10:00:00Z'),
    learn('c', 'b', 'stomp~b', '2026-12-10T11:00:00Z'),
    learn('d', 'b', 'twirl~a', '2026-12-10T12:00:00Z'),
  ];
  const today = Date.parse('2026-12-10T00:00:00Z');

  it('writes and reads whose dance a learned move is', () => {
    expect(parseMove({ teacher: 'b', move: encodeMove('twirl', 'a') })).toEqual({ base: 'twirl', origin: 'a' });
  });

  it('treats a move with no owner written down as the teacher\'s own', () => {
    expect(parseMove({ teacher: 'a', move: 'twirl' })).toEqual({ base: 'twirl', origin: 'a' });
  });

  it('counts everyone who learned a dance, through however many hands', () => {
    expect(popularity(learns).get('a')).toEqual({ learners: ['b', 'c', 'd'] });
    expect(popularity(learns).get('c')).toBeUndefined();
  });

  it('finds the dance learned most since a moment, by its owner', () => {
    expect(hottest(learns.slice(0, 4), today)).toEqual({ origin: 'b', count: 2 });
  });

  it('breaks a tie towards the most recently learned dance', () => {
    expect(hottest(learns, today)).toEqual({ origin: 'a', count: 2 });
  });

  it('has no hottest dance when nothing was learned yet', () => {
    expect(hottest(learns, Date.parse('2026-12-11T00:00:00Z'))).toBeNull();
  });

  it('lists a creature\'s own dance first, then what it learned, whose it is and who taught it', () => {
    expect(repertoire({ id: 'd', signature_move: 'tiptoe' }, learns)).toEqual([
      { origin: 'd', base: 'tiptoe', from: null }, { origin: 'a', base: 'twirl', from: 'b' },
    ]);
  });

  it('teaches the dance it learned most recently, so a dance travels on', () => {
    expect(danceToTeach({ id: 'b', signature_move: 'stomp' }, learns)).toEqual({ origin: 'a', base: 'twirl', from: 'a' });
  });

  it('teaches its own dance when the learner already has the one it learned', () => {
    expect(danceToTeach({ id: 'b', signature_move: 'stomp' }, learns, ['a'])).toEqual({ origin: 'b', base: 'stomp', from: null });
  });

  it('prefers a dance built on a motion the learner cannot do yet', () => {
    expect(danceToTeach({ id: 'b', signature_move: 'stomp' }, learns, [], ['twirl'])).toEqual({ origin: 'b', base: 'stomp', from: null });
  });

  it('has nothing to teach a friend who already knows it all', () => {
    expect(danceToTeach({ id: 'b', signature_move: 'stomp' }, learns, ['a', 'b'])).toBeNull();
  });

  it('traces how a dance travelled, oldest hand-over first', () => {
    expect(spreadOf(learns, 'a')).toEqual([
      { learner: 'b', teacher: 'a' }, { learner: 'c', teacher: 'a' }, { learner: 'd', teacher: 'b' },
    ]);
  });
});

describe('the room', () => {
  const clear = config.stage.me;

  it('has a spot for every creature shown', () => {
    expect(roomSlots(config.room, clear).length).toBeGreaterThanOrEqual(config.room.maxShown);
  });

  it('keeps the middle clear for the player', () => {
    for (const [x, z] of roomSlots(config.room, clear)) {
      expect(Math.hypot(x - clear[0], z - clear[1])).toBeGreaterThanOrEqual(config.room.clearRadius);
    }
  });

  it('shows the player, then creatures linked to it, then people\'s newest, then residents', () => {
    const row = (id, at, native = false) => ({ id, created_at: at, parts: native ? { native: true } : {} });
    const creatures = [row('n1', '2026-12-01', true), row('old', '2026-12-02'), row('new', '2026-12-09'), row('pal', '2026-12-03'), row('me', '2026-12-08')];
    const shown = pickShown(creatures, { myId: 'me', learns: [{ learner: 'me', teacher: 'pal' }], max: 4 });
    expect(shown.map((c) => c.id)).toEqual(['me', 'pal', 'new', 'old']);
  });
});

describe('rankDancesByText', () => {
  it('puts the dance whose tags match the sentence first', () => {
    expect(rankDancesByText('像小鸡一样', config.dances)[0].id).toBe('chicken');
    expect(rankDancesByText('开心地转圈', config.dances)[0].id).toMatch(/whirl|lambada/);
  });

  it('returns every dance', () => {
    expect(rankDancesByText('随便', config.dances)).toHaveLength(config.dances.length);
  });
});
