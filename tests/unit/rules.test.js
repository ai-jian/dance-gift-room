/**
 * Unit tests for the game rules (src/game/rules.js) and the diary writer.
 * Fixtures come from the shipped config so the tests follow tuning changes.
 */
import { describe, expect, it } from 'vitest';
import config from '../../src/config/game.json';
import {
  directorPlan, judgeScore, learnDance, personalityFrom, rankDancesByText, scoreContest, shapeKind,
  suggestBodyType, visitOutcome,
} from '../../src/game/rules.js';
import { writeDiary } from '../../src/game/diary.js';

const friend = (id) => config.friends.find((f) => f.id === id);
const dance = (id) => config.dances.find((d) => d.id === id);
const judges = [...config.friends, config.guest];

describe('personality', () => {
  it('test_personality_follows_how_the_creature_was_made', () => {
    expect(personalityFrom('draw')).toBe('lively');
    expect(personalityFrom('shapes')).toBe('shy');
    expect(personalityFrom('photo')).toBe('curious');
  });
});

describe('body type', () => {
  it('test_body_type_caption_keywords_win_over_shape', () => {
    expect(suggestBodyType({ caption: '一只橘色的猫', keywords: [] }, { aspect: 1, fill: 0.78 })).toBe('quad');
    expect(suggestBodyType({ caption: '', keywords: ['mug'] }, { aspect: 1, fill: 0.78 })).toBe('limb');
  });
  it('test_body_type_shape_fallback_covers_all_four_types', () => {
    expect(suggestBodyType({}, { aspect: 1, fill: 0.78 })).toBe('morph');
    expect(suggestBodyType({}, { aspect: 1.8, fill: 0.7 })).toBe('quad');
    expect(suggestBodyType({}, { aspect: 0.9, fill: 0.3 })).toBe('rigged');
    expect(suggestBodyType({}, { aspect: 0.9, fill: 0.95 })).toBe('limb');
  });
  it('test_shape_kind_boxy_body_is_not_round', () => {
    expect(shapeKind({ aspect: 0.85, fill: 0.92 })).toBe('boxy');
  });
});

describe('friendship', () => {
  const cfg = config.friendship;
  it('test_visit_loved_item_reaches_teaching_level', () => {
    const f = friend('latte');
    expect(visitOutcome(f, f.loves, 'shy', cfg)).toEqual({ level: cfg.maxLevel, reaction: 'love', sameMood: false });
  });
  it('test_visit_neutral_item_stops_at_base_level', () => {
    const f = friend('bubble');
    const out = visitOutcome(f, 'yarn', 'lively', cfg);
    expect(out.reaction).toBe('meh');
    expect(out.level).toBe(cfg.base);
  });
  it('test_visit_same_personality_adds_a_level_and_caps_at_max', () => {
    const f = friend('bubble');
    expect(visitOutcome(f, f.likes[0], f.personality, cfg).level).toBe(cfg.base + cfg.like + cfg.sameMood);
    expect(visitOutcome(f, f.loves, f.personality, cfg).level).toBe(cfg.maxLevel);
  });
  it('test_every_item_is_loved_by_at_most_one_friend_and_gem_by_none', () => {
    for (const item of config.items) {
      expect(config.friends.filter((f) => f.loves === item.id).length).toBeLessThanOrEqual(1);
    }
    expect(config.friends.some((f) => f.loves === 'gem')).toBe(false);
  });
});

describe('dance slots', () => {
  it('test_learn_full_slots_require_dropping_one', () => {
    const known = [...config.startDances];
    expect(known.length).toBe(config.slots);
    expect(learnDance(known, 'salsa', null, config.slots)).toEqual(known);
    expect(learnDance(known, 'salsa', known[0], config.slots)).toEqual(['salsa', known[1]]);
  });
  it('test_learn_free_slot_appends_and_known_dance_is_a_no_op', () => {
    expect(learnDance(['bear'], 'salsa', null, 2)).toEqual(['bear', 'salsa']);
    expect(learnDance(['bear', 'salsa'], 'salsa', 'bear', 2)).toEqual(['bear', 'salsa']);
  });
  it('test_learn_dropping_an_unknown_dance_changes_nothing', () => {
    expect(learnDance(['bear', 'lambada'], 'salsa', 'whirl', 2)).toEqual(['bear', 'lambada']);
  });
});

describe('contest', () => {
  const cfg = config.contest;
  it('test_judge_owner_of_the_dance_gives_the_bonus', () => {
    expect(judgeScore(friend('latte'), dance('salsa'), cfg)).toEqual({ hearts: cfg.ownerBonus, reason: 'owner' });
  });
  it('test_judge_shy_prefers_small_and_lively_prefers_big', () => {
    const shy = friend('bubble'), lively = config.guest;
    expect(judgeScore(shy, dance('bear'), cfg).hearts).toBeGreaterThan(judgeScore(shy, dance('salsa'), cfg).hearts);
    expect(judgeScore(lively, dance('salsa'), cfg).hearts).toBeGreaterThan(judgeScore(lively, dance('bear'), cfg).hearts);
    expect(judgeScore(shy, dance('salsa'), cfg).reason).toBe('tooBig');
    expect(judgeScore(lively, dance('bear'), cfg).reason).toBe('tooSmall');
  });
  it('test_judge_curious_prefers_a_dance_learned_from_a_friend', () => {
    const curious = friend('moo');
    expect(judgeScore(curious, dance('salsa'), cfg)).toEqual({ hearts: cfg.curiousLearned, reason: 'new' });
    expect(judgeScore(curious, dance('bear'), cfg)).toEqual({ hearts: cfg.curiousOwn, reason: 'plain' });
  });
  it('test_contest_scores_stay_in_range_and_total_adds_up', () => {
    for (const d of config.dances) {
      const r = scoreContest(judges, d, cfg);
      expect(r.max).toBe(judges.length * 5);
      expect(r.total).toBe(r.scores.reduce((a, s) => a + s.hearts, 0));
      for (const s of r.scores) { expect(s.hearts).toBeGreaterThanOrEqual(1); expect(s.hearts).toBeLessThanOrEqual(5); }
      expect(cfg.titles.map((t) => t.title)).toContain(r.title);
    }
  });
  it('test_contest_a_learned_big_dance_beats_the_baby_dance', () => {
    expect(scoreContest(judges, dance('salsa'), cfg).total).toBeGreaterThan(scoreContest(judges, dance('bear'), cfg).total);
  });
});

describe('director', () => {
  it('test_rank_keyword_match_puts_the_matching_dance_first', () => {
    expect(rankDancesByText('转圈 旋转', config.dances)[0].id).toBe('whirl');
    expect(rankDancesByText('像小鸡一样', config.dances)[0].id).toBe('chicken');
  });
  it('test_plan_uses_only_the_given_vocabulary_and_segment_length', () => {
    const plan = directorPlan('开心地跳', ['salsa', 'bear'], config.dances, config.director);
    expect(plan.segments.length).toBe(config.director.segments);
    for (const s of plan.segments) {
      expect(['salsa', 'bear']).toContain(s.dance);
      expect(s.length).toBeLessThanOrEqual(config.director.segmentSec);
      const d = dance(s.dance);
      expect(s.start).toBeGreaterThanOrEqual(d.start);
      expect(s.start + s.length).toBeLessThanOrEqual(d.start + d.length + 1e-9);
    }
  });
  it('test_plan_mood_words_change_exaggeration_and_empty_vocabulary_gives_no_segments', () => {
    const calm = directorPlan('害羞地', ['bear'], config.dances, config.director);
    const wild = directorPlan('激动', ['bear'], config.dances, config.director);
    expect(wild.exaggeration).toBeGreaterThan(calm.exaggeration);
    expect(directorPlan('随便', [], config.dances, config.director).segments).toEqual([]);
  });
});

describe('diary', () => {
  const visit = (level, reaction) => ({ name: '小拿', from: '沙漠咖啡馆', world: '沙漠咖啡馆', level, reaction, danceName: '拿铁萨尔萨' });
  it('test_diary_mentions_the_gift_only_when_a_dance_was_taught', () => {
    const taught = writeDiary({ name: '涂涂', personality: 'lively', taps: 3, itemName: '旧唱片', visits: [visit(4, 'love')] });
    const greeted = writeDiary({ name: '涂涂', personality: 'lively', taps: 0, itemName: '小花', visits: [visit(1, 'meh')] });
    expect(taught.paragraphs.join('')).toContain('教给了我');
    expect(taught.paragraphs[0]).toContain('3 下');
    expect(greeted.paragraphs.join('')).not.toContain('教给了我');
    expect(taught.closings.length).toBeGreaterThanOrEqual(2);
  });
  it('test_diary_every_personality_has_a_voice', () => {
    for (const p of Object.keys(config.personalities)) {
      expect(writeDiary({ name: 'x', personality: p, taps: 0, itemName: '小花', visits: [] }).paragraphs.length).toBeGreaterThan(0);
    }
  });
});
