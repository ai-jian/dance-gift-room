import { describe, expect, it } from 'vitest';
import { createI18n, pickLanguage, DEFAULT_LANG } from '../../src/i18n.js';
import en from '../../src/config/strings.en.json';
import zh from '../../src/config/strings.zh.json';
import game from '../../src/config/game.json';
import natives from '../../src/config/natives.json';
import vibes from '../../src/config/vibes.json';

const storageWith = (value) => ({ getItem: () => value, setItem: () => {} });
const TABLES = { en: { hi: 'Hi {name}', pets: { one: '{n} pet', other: '{n} pets' }, only: 'English only' }, zh: { hi: '你好 {name}', pets: '{n} 只' } };

describe('pickLanguage', () => {
  it('test_pickLanguage_nothing_stored_no_browser_hint_is_english', () => {
    expect(pickLanguage(storageWith(null), [])).toBe(DEFAULT_LANG);
    expect(DEFAULT_LANG).toBe('en');
  });
  it('test_pickLanguage_stored_choice_wins_over_browser', () => {
    expect(pickLanguage(storageWith('zh'), ['en-US'])).toBe('zh');
    expect(pickLanguage(storageWith('en'), ['zh-CN'])).toBe('en');
  });
  it('test_pickLanguage_browser_language_preselects_when_nothing_stored', () => {
    expect(pickLanguage(storageWith(null), ['zh-CN', 'en'])).toBe('zh');
  });
  it('test_pickLanguage_unknown_values_fall_back_to_english', () => {
    expect(pickLanguage(storageWith('klingon'), ['fr-FR'])).toBe('en');
    expect(pickLanguage({ getItem: () => { throw new Error('blocked'); } }, [])).toBe('en');
  });
});

describe('createI18n', () => {
  it('test_t_fills_placeholders_in_the_active_language', () => {
    expect(createI18n({ tables: TABLES, lang: 'en' }).t('hi', { name: 'Bo' })).toBe('Hi Bo');
    expect(createI18n({ tables: TABLES, lang: 'zh' }).t('hi', { name: 'Bo' })).toBe('你好 Bo');
  });
  it('test_t_chooses_singular_and_plural_by_n', () => {
    const { t } = createI18n({ tables: TABLES, lang: 'en' });
    expect(t('pets', { n: 1 })).toBe('1 pet');
    expect(t('pets', { n: 3 })).toBe('3 pets');
  });
  it('test_t_missing_in_chinese_falls_back_to_english_and_missing_everywhere_shows_the_key', () => {
    const { t, has } = createI18n({ tables: TABLES, lang: 'zh' });
    expect(t('only')).toBe('English only');
    expect(t('nope')).toBe('nope');
    expect(has('nope')).toBe(false);
  });
  it('test_pick_reads_the_field_for_the_language', () => {
    const vibe = { label: '暖暖午后', labelEn: 'Cozy Afternoon' };
    expect(createI18n({ tables: TABLES, lang: 'en' }).pick(vibe, 'label')).toBe('Cozy Afternoon');
    expect(createI18n({ tables: TABLES, lang: 'zh' }).pick(vibe, 'label')).toBe('暖暖午后');
  });
});

describe('string tables', () => {
  it('test_tables_have_the_same_keys', () => {
    expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort());
  });
  it('test_english_table_has_no_chinese_text', () => {
    const leaked = Object.entries(en).filter(([, v]) => /[一-鿿]/.test(JSON.stringify(v))).map(([k]) => k);
    expect(leaked).toEqual([]);
  });
  it('test_every_configured_dance_personality_body_native_has_text', () => {
    const need = [
      ...game.dances.map((d) => `dance.${d.id}`),
      ...Object.keys(game.personalities).flatMap((p) => ['label', 'adj', 'blurb', 'taste', 'tasteMe'].map((f) => `personality.${p}.${f}`)),
      ...Object.keys(game.personalities).flatMap((p) => [`say.ask.${p}`, `say.yes.${p}`]),
      ...Object.keys(game.bodyTypes).flatMap((b) => [`body.${b}.label`, `body.${b}.hint`]),
      ...natives.natives.map((n) => `native.${n.id.slice(-2)}`),
    ];
    expect(need.filter((k) => !(k in en))).toEqual([]);
  });
  it('test_every_vibe_has_a_stand_in_and_both_names', () => {
    for (const v of vibes.vibes) {
      expect(game.vibeStandIns[v.id], v.id).toBeTruthy();
      expect(v.label && v.labelEn, v.id).toBeTruthy();
    }
  });
});
