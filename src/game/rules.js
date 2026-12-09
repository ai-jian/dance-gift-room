/**
 * Game rules as pure functions: personality, body-type guess, friendship,
 * dance slots, contest scoring and the director's move picking. Nothing here
 * touches the DOM or three.js, so everything is unit-testable; every number
 * comes from `config/game.json`.
 */

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/**
 * Personality comes from how the creature was made.
 * @param {'draw'|'photo'|'shapes'} method
 * @returns {'lively'|'shy'|'curious'}
 */
export function personalityFrom(method) {
  if (method === 'shapes') return 'shy';
  if (method === 'photo') return 'curious';
  return 'lively';
}

const BODY_KEYWORDS = {
  quad: ['猫', '狗', '兔', '狐', '熊', '马', '鹿', '四足', 'cat', 'dog', 'rabbit', 'fox', 'bear', 'horse', 'puppy', 'kitten'],
  rigged: ['小人', '人物', '人偶', '玩偶', '娃娃', '机器人', '公仔', '小孩', 'person', 'doll', 'robot', 'girl', 'boy', 'figure', 'toy'],
  morph: ['鱼', '团子', '史莱姆', '水母', '云', '球', '幽灵', '果冻', 'fish', 'slime', 'blob', 'jelly', 'cloud', 'ball', 'ghost'],
  limb: ['杯', '盒', '瓶', '书', '罐', '面包', '苹果', '水果', 'cup', 'mug', 'box', 'bottle', 'book', 'can', 'bread', 'apple'],
};

/**
 * Guesses how a creature should dance from a caption and the picture's shape.
 * @param {{caption?: string, keywords?: string[]}} caption Image caption result.
 * @param {{aspect: number, fill: number}} shape Mask width/height and how much of its box it fills.
 * @returns {'limb'|'rigged'|'quad'|'morph'}
 */
export function suggestBodyType(caption, shape) {
  const text = `${caption?.caption ?? ''} ${(caption?.keywords ?? []).join(' ')}`.toLowerCase();
  for (const type of ['quad', 'rigged', 'morph', 'limb']) {
    if (BODY_KEYWORDS[type].some((k) => text.includes(k))) return type;
  }
  return { round: 'morph', long: 'quad', spindly: 'rigged', boxy: 'limb' }[shapeKind(shape)];
}

/**
 * A rough reading of a silhouette.
 * @param {{aspect: number, fill: number}} shape Mask width/height and how much of its box it fills.
 * @returns {'round'|'long'|'spindly'|'boxy'}
 */
export function shapeKind(shape) {
  if (shape.aspect > 1.5) return 'long'; // wide, low body
  if (shape.fill < 0.42) return 'spindly'; // probably has its own limbs
  if (shape.fill >= 0.66 && shape.fill <= 0.86 && shape.aspect > 0.75 && shape.aspect < 1.3) return 'round'; // a disc fills ~0.79 of its box
  return 'boxy';
}

/**
 * How far a friendship climbs in one visit.
 * @param {{loves: string, likes: string[], personality: string}} friend
 * @param {string} itemId What the creature carried today.
 * @param {string} personality The creature's personality.
 * @param {object} cfg `config.friendship`
 * @returns {{level: number, reaction: 'love'|'like'|'meh', sameMood: boolean}}
 */
export function visitOutcome(friend, itemId, personality, cfg) {
  const reaction = friend.loves === itemId ? 'love' : friend.likes.includes(itemId) ? 'like' : 'meh';
  const sameMood = friend.personality === personality;
  const points = cfg.base + (reaction === 'love' ? cfg.love : reaction === 'like' ? cfg.like : 0) + (sameMood ? cfg.sameMood : 0);
  return { level: clamp(points, 1, cfg.maxLevel), reaction, sameMood };
}

/**
 * Learns a dance into a limited set of slots.
 * @param {string[]} known Current dances (length <= slots).
 * @param {string} danceId Dance to learn.
 * @param {string|null} dropId Dance to give up; required when the slots are full.
 * @param {number} slots
 * @returns {string[]} New list; unchanged when the request is not valid.
 */
export function learnDance(known, danceId, dropId, slots) {
  if (known.includes(danceId)) return known;
  if (known.length < slots) return [...known, danceId];
  if (!dropId || !known.includes(dropId)) return known;
  return known.map((d) => (d === dropId ? danceId : d));
}

/**
 * One audience member's score for a performance.
 * @param {{id: string, personality: string, dance: string}} judge
 * @param {{id: string, energy: number, owner: string}} dance The dance performed.
 * @param {object} cfg `config.contest`
 * @returns {{hearts: number, reason: 'owner'|'big'|'small'|'new'|'plain'|'tooBig'|'tooSmall'}}
 */
export function judgeScore(judge, dance, cfg) {
  if (dance.id === judge.dance) return { hearts: cfg.ownerBonus, reason: 'owner' };
  if (judge.personality === 'curious') {
    const learned = dance.owner !== 'self';
    return { hearts: learned ? cfg.curiousLearned : cfg.curiousOwn, reason: learned ? 'new' : 'plain' };
  }
  const ideal = judge.personality === 'shy' ? cfg.shyIdeal : cfg.livelyIdeal;
  const hearts = clamp(Math.round(5 - Math.abs(dance.energy - ideal) * cfg.spread), 1, 5);
  if (hearts >= 4) return { hearts, reason: judge.personality === 'shy' ? 'small' : 'big' };
  return { hearts, reason: dance.energy > ideal ? 'tooBig' : 'tooSmall' };
}

/**
 * Scores a whole contest.
 * @param {object[]} judges
 * @param {object} dance
 * @param {object} cfg `config.contest`
 * @returns {{scores: {judge: object, hearts: number, reason: string}[], total: number, max: number, title: string, line: string}}
 */
export function scoreContest(judges, dance, cfg) {
  const scores = judges.map((judge) => ({ judge, ...judgeScore(judge, dance, cfg) }));
  const total = scores.reduce((a, s) => a + s.hearts, 0);
  // titles are authored for four judges; scale so a smaller audience still reaches them
  const scaled = judges.length ? (total * 4) / judges.length : 0;
  const t = cfg.titles.find((x) => scaled >= x.min) ?? cfg.titles[cfg.titles.length - 1];
  return { scores, total, max: judges.length * 5, title: t.title, line: t.line };
}

const MOODS = [
  { keys: ['开心', '高兴', '激动', '兴奋', '疯', '热情', '快', 'happy', 'excited', 'fast', 'wild'], exaggeration: 1.7 },
  { keys: ['害羞', '慢', '轻', '温柔', '困', '悄悄', 'shy', 'slow', 'gentle', 'sleepy', 'soft'], exaggeration: 1.0 },
];

/**
 * Local stand-in for the motion-library search: ranks dances by keyword overlap.
 * @param {string} text The player's description.
 * @param {{id: string, tags: string[], name: string, energy: number}[]} dances Vocabulary to pick from.
 * @returns {{id: string, score: number}[]} Best first; every dance is returned.
 */
export function rankDancesByText(text, dances) {
  const t = text.toLowerCase();
  let hash = 0;
  for (const ch of t) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  return dances
    .map((d, i) => {
      let score = 0;
      for (const tag of d.tags) if (t.includes(tag.toLowerCase())) score += 2;
      if (t.includes(d.name.toLowerCase())) score += 3;
      // stable, text-dependent tie-break so different sentences give different dances
      score += ((hash >> (i * 3)) & 7) / 16;
      return { id: d.id, score };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * Turns ranked dances into a spliced improvisation.
 * @param {string} text The player's description (sets the mood).
 * @param {string[]} rankedIds Dance ids, best first.
 * @param {{id: string, start: number, length: number}[]} dances Dance data.
 * @param {{segmentSec: number, segments: number}} cfg `config.director`
 * @returns {{segments: {dance: string, start: number, length: number}[], exaggeration: number}}
 */
export function directorPlan(text, rankedIds, dances, cfg) {
  const t = text.toLowerCase();
  const mood = MOODS.find((m) => m.keys.some((k) => t.includes(k)));
  const ids = rankedIds.filter((id) => dances.some((d) => d.id === id));
  const segments = [];
  for (let i = 0; i < cfg.segments && ids.length; i++) {
    const d = dances.find((x) => x.id === ids[i % ids.length]);
    // later repeats of the same dance start further in, so the splice is not a loop
    const offset = Math.floor(i / ids.length) * cfg.segmentSec;
    const start = d.start + Math.min(offset, Math.max(0, d.length - cfg.segmentSec));
    segments.push({ dance: d.id, start, length: Math.min(cfg.segmentSec, d.length) });
  }
  return { segments, exaggeration: mood ? mood.exaggeration : 1.3 };
}
