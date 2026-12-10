/**
 * Player-facing text. Every string the game shows comes from a table in
 * src/config/strings.<lang>.json; nothing is written in code. English is the
 * default; Chinese is an option the player picks with the EN / 中文 switch,
 * and the choice is remembered in the browser.
 *
 * Implements design/game-brief.md, Features: "English by default, Chinese optional".
 */
export const LANGS = ['en', 'zh'];
export const DEFAULT_LANG = 'en';
const STORE_KEY = 'dgr.lang.v1';

/**
 * Picks the language to start in: the stored choice, else the browser's
 * language when it is one we have, else English.
 * @param {{getItem: (k: string) => string|null}|null} storage
 * @param {string[]} [preferred] Browser languages, most wanted first.
 * @returns {string}
 */
export function pickLanguage(storage, preferred = []) {
  let stored = null;
  try { stored = storage?.getItem(STORE_KEY) ?? null; } catch { stored = null; }
  if (LANGS.includes(stored)) return stored;
  for (const p of preferred) {
    const short = String(p).toLowerCase().split('-')[0];
    if (LANGS.includes(short)) return short;
  }
  return DEFAULT_LANG;
}

/**
 * @param {{tables: Record<string, Record<string, string|{one: string, other: string}>>, lang: string,
 *   storage?: {setItem: (k: string, v: string) => void}|null}} o
 * @returns {{lang: string, t: (key: string, vars?: Record<string, string|number>) => string,
 *   has: (key: string) => boolean, pick: (obj: object, field: string) => string, remember: (lang: string) => void}}
 */
export function createI18n({ tables, lang, storage = null }) {
  const active = LANGS.includes(lang) ? lang : DEFAULT_LANG;
  const lookup = (key) => tables[active]?.[key] ?? tables[DEFAULT_LANG]?.[key];
  return {
    lang: active,
    /** Whether a key exists in the active or the default table. */
    has: (key) => lookup(key) != null,
    /**
     * The text for `key`, with `{name}` placeholders filled from `vars`. A table entry of the form
     * `{one, other}` is chosen by `vars.n`. A missing key returns the key itself, so gaps are visible.
     */
    t(key, vars = {}) {
      let text = lookup(key);
      if (text == null) return key;
      if (typeof text === 'object') text = Number(vars.n) === 1 ? text.one : text.other;
      return text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
    },
    /** Reads a field that config files give in both languages as `field` (Chinese) and `fieldEn`. */
    pick: (obj, field) => (active === 'zh' ? obj?.[field] : obj?.[`${field}En`]) ?? obj?.[`${field}En`] ?? obj?.[field] ?? '',
    /** Stores the player's choice for next time. */
    remember(next) { try { storage?.setItem(STORE_KEY, next); } catch { /* private mode: the choice lasts this visit only */ } },
  };
}
