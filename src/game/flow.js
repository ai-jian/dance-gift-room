/**
 * The whole experience as one script: the impossible room showing itself off →
 * "jump in" → make a creature → hatch → give it a signature dance of its own →
 * move in → answer residents' dances to make friends and learn the dances they
 * carry → put on a song so the room transforms and everyone dances → a dance
 * card to share. It owns the game state, asks rules.js for every outcome,
 * talks to the shared room and V2Fun only through their adapters, and drives
 * the stage, the creatures and the HUD.
 *
 * A dance belongs to the creature that first had it. When it is passed on,
 * the learn record keeps that owner, and whoever dances it wears the owner's
 * mark: that is how the player sees their dance travel from one resident to
 * the next.
 *
 * Player-facing text comes from the string tables through G.i18n.
 *
 * Implements design/game-brief.md (First minute, Core loop, Features 1-7).
 */
import { mountCreate } from '../ui/create.js';
import { esc } from '../ui/hud.js';
import { Creature } from '../creatures/creature.js';
import { buildPuffy } from '../creatures/puffy.js';
import { loadGlbObject } from '../creatures/glbObject.js';
import { buildResident, nativePicture, shrinkPicture } from '../creatures/residents.js';
import { isNative } from '../room/natives.js';
import { buildEgg, identityColor, titleShot, ENTER_SHOT, vibeSwatch, FRAGMENT_SLOTS, worldTypeFor } from '../art/index.js';
import {
  countHits, danceToTeach, encodeMove, hottest, judgeResponse, likedTag, movesItLikes, parseMove, personalityFrom,
  pickShown, popularity, repertoire, roomSlots, spreadOf, suggestBodyType, tagMoves,
} from './rules.js';
import { measureMoves } from '../motion/measure.js';

const RING_COLORS = ['#ff8f6b', '#5aa7ff', '#ffd24d', '#7fd0e8', '#9b6bdf', '#5fbf73', '#ff8fc7', '#f2c078'];
const FRIEND_RING = '#ff5d7a';
const DESCRIBE = '+describe';
const backOut = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const hashOf = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h; };
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const newId = () => (globalThis.crypto?.randomUUID ? crypto.randomUUID() : `me-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);

/**
 * Runs the game.
 * @param {object} G Game context built in main.js: config, stage, sched, hud, music, library,
 *   ready (promise of the loaded library and room), room (3D), shared (room adapter), v2fun,
 *   confetti, ui (overlay root), auto, state, creatures, beats(), setSong().
 */
export async function runGame(G) {
  const { config, stage, sched, hud, music, v2fun } = G;
  const S = G.state;
  const T = config.timing;
  const R = config.response;
  const P = config.personalities;
  const { t } = G.i18n;
  /** A motion's name in the player's language (motions fetched from V2Fun keep the name they came with). */
  const moveName = (id) => (G.i18n.has(`dance.${id}`) ? t(`dance.${id}`) : G.library.meta.get(id)?.name ?? t('dance.unknown'));
  /** A resident's name: the original residents are named in the string tables, everyone else by their maker. */
  const nameOf = (row) => { const key = `native.${String(row.id).slice(-2)}`; return isNative(row) && G.i18n.has(key) ? t(key) : row.name; };
  /** A line of personality text; personalities this build does not know read as lively. */
  const pt = (id, field) => t(`personality.${P[id] ? id : 'lively'}.${field}`);
  const line = (group, id) => t(`say.${group}.${G.i18n.has(`say.${group}.${id}`) ? id : 'lively'}`);
  const say = (creature, text, sec = T.bubbleSec, cls = '') => hud.bubble(creature, esc(text), sec / G.speed, cls);
  const beatsToSec = (b) => (b * 60) / G.song.bpm;
  /** How a creature row sounds: its personality picks the voice, its id keeps it the same every time. */
  const voiceOf = (row) => ({ personality: row.personality, seed: row.id });
  const myVoice = () => ({ personality: S.personality, seed: S.myId });
  const speak = (row, mood, opts = {}) => music.voice.say(row.personality, mood, { seed: row.id, ...opts });
  /** The song fills out as the player makes friends, and each friend's voice joins it. */
  const tuneToFriends = () => music.setIntensity(G.intensityForFriends(S.friends.length));
  S.owner = {}; // motion id the player can dance → id of the creature whose dance it is (absent: a basic step)

  /** Marks progress; a scripted run can stop here. */
  async function mark(name) {
    S.stage = name;
    if (G.auto.stop === name) { G.speed = 1; stage.settleShot(); await new Promise(() => {}); }
  }

  // ---------- the room everyone shares ----------
  await G.ready;
  const shared = G.shared;
  const residents = new Map(); // creature id → Creature
  let creatures = [], learns = [];
  // spread over the whole floor: slots are handed out in a fixed scattered order
  const slots = roomSlots(config.room, config.stage.me).map((s, i) => [s, (i * 7) % 25]).sort((a, b) => a[1] - b[1] || a[0][0] - b[0][0]).map(([s]) => s);
  const taken = new Set();
  let tags = {};
  let fragments = 0;

  /** Measures every loaded move and works out its tags. */
  function retag() {
    tags = tagMoves(measureMoves(G.library, [...G.library.meta.keys()], config.morph, config.traits.sampleHz), config.traits);
    S.tags = tags;
  }
  retag();
  const tagChips = (id) => (tags[id] ?? []).filter((tag) => tag !== 'mid').map((tag) => `<i class="tag tag-${tag}">${esc(t(`trait.${tag}`))}</i>`).join('') || `<i class="tag">${esc(t('trait.mid'))}</i>`;

  /** A move id every client can play: unknown ids fall back to a starter move. */
  const playable = (id) => (G.library.meta.has(id) ? id : config.starterMoves[0]);
  /** A resident's marker colour: its own, unless that reads as white (you) or gold (rewards). */
  const colorOf = (row) => identityColor(row) ?? row.parts?.color ?? RING_COLORS[hashOf(row.id) % RING_COLORS.length];
  const rowOf = (id) => creatures.find((c) => c.id === id);
  /** The vibe a creature's heart turns the laundromat into. */
  const heartOf = (row) => G.vibes.find((v) => v.id === config.heartWorld?.[worldTypeFor(row)]) ?? null;
  /** What the creature hung up when it moved in, in words. */
  const garmentOf = (row) => { const key = `garment.${worldTypeFor(row)}`; return G.i18n.has(key) ? t(key) : null; };
  const pictures = new Map();
  /** A small picture of a creature for its photo, or null when it has none to show. */
  function pictureOf(row) {
    if (pictures.has(row.id)) return pictures.get(row.id);
    let url = null;
    try {
      if (typeof row.image === 'string' && row.image.startsWith('data:')) url = row.image;
      else if (row.parts?.native && row.parts?.look) url = shrinkPicture(nativePicture(row), { imageSize: 128, imageQuality: 0.8 });
    } catch { url = null; }
    pictures.set(row.id, url);
    return url;
  }
  const myLearners = () => (S.me ? popularity(learns).get(S.me.id)?.learners ?? [] : []);

  // ---------- whose dance is it ----------
  /** What a creature's own dance is called: the name its maker gave it, else "<maker>'s <motion>". */
  const danceNameOf = (row) => row.parts?.dance_name
    || (isNative(row) ? moveName(playable(row.signature_move)) : t('sig.defaultName', { name: row.name, move: moveName(playable(row.signature_move)) }));
  /** The name of a dance someone carries: its owner's name for it when it is the owner's signature. */
  function danceTitle(d) {
    const owner = d.origin && rowOf(d.origin);
    return owner && playable(owner.signature_move) === playable(d.base) ? danceNameOf(owner) : moveName(playable(d.base));
  }
  /** The name of a move the player can dance. */
  const knownName = (id) => (id === S.signature ? S.danceName : danceTitle({ base: id, origin: S.owner[id] }));
  const myDance = (id) => ({ base: id, origin: S.owner[id] ?? null });
  /** A dance looks the way its owner moves: quicker or slower, bigger or smaller, by the owner's personality. */
  function styleOf(originId) {
    const personality = originId && originId === S.myId ? S.personality : rowOf(originId)?.personality;
    return config.danceStyles[personality] ?? { rate: 1, exaggeration: 1 };
  }
  /**
   * Starts a creature dancing a list of dances, in the style of the first one's owner.
   * @param {Creature} c
   * @param {{base: string, origin: string|null}[]} list
   * @param {{exaggeration?: number, time?: number}} [o]
   */
  function dance(c, list, o = {}) {
    const style = styleOf(list[0].origin);
    c.playlist = list;
    c.tempoScale = style.rate;
    c.startDance(list.map((d) => G.library.highlight(playable(d.base))), { time: o.time ?? 0, exaggeration: (o.exaggeration ?? 1.35) * style.exaggeration });
  }

  /** Sets what a resident dances in the crowd: its own dance, then the ones it learned (the player's first). */
  function setCrowdDance(c, { aligned = false } = {}) {
    const rep = repertoire(c.row, learns);
    const mine = rep.find((m) => S.me && m.origin === S.me.id);
    const list = [rep[0], ...(mine ? [mine] : []), ...rep.slice(1).filter((m) => m !== mine)].slice(0, 3);
    // everyone starts somewhere else in their loop, so no two neighbours move alike — except in the group dance
    dance(c, list, { time: aligned ? 0 : (hashOf(c.id) % 700) / 100, exaggeration: 1.3 });
    c.face(((hashOf(c.id) % 9) - 4) * 0.05);
  }

  /** Shows whose dance a creature is dancing: the owner's badge over its head and the owner's name at its feet. */
  function setSource(c, originId) {
    if ((c.sourceOf ?? null) === (originId ?? null)) return;
    if (c.badge) { c.group.remove(c.badge); c.badge = null; }
    c.sourceOf = originId ?? null;
    // only dances made by people are marked: the residents' own dances passing between them would bury the player's
    const from = originId ? rowOf(originId) : null;
    const owner = from && !isNative(from) ? from : null;
    // the player's own dance is tagged in the colour of their name tag, so it is spotted at a glance
    hud.sourceTag(c, owner ? t('source.tag', { name: nameOf(owner) }) : null, !owner ? '' : owner.id === S.me?.id ? 'var(--accent)' : colorOf(owner));
    if (!owner) return;
    const inv = 1 / c.group.scale.x;
    c.badge = G.room.learnMarker(owner);
    c.badge.scale.multiplyScalar(inv);
    c.badge.position.y = (c.height + 0.28) * inv;
    c.group.add(c.badge);
  }
  G.ticks.add(() => {
    for (const c of residents.values()) {
      const playing = c.mode === 'dance' && c.dance ? c.dance.sequencer.labelAt(c.dance.time) : null;
      const entry = playing ? c.playlist?.find((d) => playable(d.base) === playing) : null;
      setSource(c, entry?.origin && entry.origin !== c.id ? entry.origin : null);
    }
  });

  // nobody else's name is written across the player's creature: tags of residents standing behind it are hidden
  let subject = null; // what the player is looking at: the egg, then their creature ({group, height})
  G.ticks.add(() => {
    const who = S.me ?? subject;
    const H = config.room.tagHide;
    let box = null;
    if (who) {
      const at = who.group.position;
      const top = stage.project(G.tmpV.set(at.x, at.y + who.height, at.z));
      const foot = stage.project(G.tmpV.set(at.x, 0, at.z));
      box = { x: top.x, top: top.y - H.topPx, bottom: foot.y + H.bottomPx, half: (foot.y - top.y) * 0.5 + H.sidePx, z: at.z };
    }
    for (const c of residents.values()) {
      const p = c.group.position;
      const tag = box && p.z < box.z ? stage.project(G.tmpV.set(p.x, -0.08, p.z)) : null;
      c.tagHidden = !!tag && Math.abs(tag.x - box.x) < box.half && tag.y > box.top && tag.y < box.bottom;
    }
  });

  function spawn(creature, x, z, pop = true) {
    creature.setPosition(x, z);
    stage.scene.add(creature.group);
    G.creatures.push(creature);
    if (!pop) return Promise.resolve();
    const base = creature.group.scale.x;
    return sched.tween(0.55, (k) => creature.group.scale.setScalar(Math.max(0.001, base * backOut(k))));
  }

  /** Tapes a resident's piece of world into the room, keeping one place free for the player's own. */
  function addFragment(row) {
    if (fragments >= FRAGMENT_SLOTS.length - 1) return;
    if (G.room.addResident(row)) fragments++;
  }

  /** Adds a creature row to the 3D room. */
  async function addResident(row, { enter = false } = {}) {
    if (residents.has(row.id) || row.id === S.me?.id) return null;
    const slot = slots.find((s) => !taken.has(s));
    if (!slot) return null;
    taken.add(slot);
    const c = await buildResident(row, { library: G.library, config });
    c.slot = slot;
    c.setRing(colorOf(row), config.room.ringRadius);
    residents.set(row.id, c);
    addFragment(row);
    if (enter) {
      const [dx, dz] = config.stage.door;
      G.room.setDoor(colorOf(row));
      await spawn(c, dx, dz + 0.5);
      hud.nameTag(c, nameOf(row));
      await c.walkTo(slot[0], slot[1]);
      G.room.setDoor(null);
    } else {
      spawn(c, slot[0], slot[1], false);
      hud.nameTag(c, nameOf(row));
    }
    setCrowdDance(c);
    return c;
  }

  /** Refreshes the chips that say what is happening in the shared room. */
  function showRoomInfo() {
    const hot = hottest(learns, startOfToday());
    const hotRow = hot && rowOf(hot.origin);
    const lines = [{ html: t('room.shared', { state: t(`room.state.${shared.mode === 'supabase' ? 'supabase' : shared.note ? 'fallback' : 'local'}`), n: creatures.length }) }];
    lines.push({ html: hot && hotRow ? t('room.hot', { move: esc(danceNameOf(hotRow)), name: esc(nameOf(hotRow)), n: hot.count }) : t('room.hotNone') });
    if (S.me) {
      const n = myLearners().length;
      lines.push({ html: t(n ? 'room.mine' : 'room.mineNone', { move: esc(S.danceName), n }) });
    }
    hud.setRoom(lines);
  }

  [creatures, learns] = await Promise.all([shared.listCreatures(), shared.listLearns()]);
  // pictures are fetched only for the creatures that get a place on the floor
  const shownRows = await shared.withImages(pickShown(creatures, { myId: shared.myId(), learns, max: config.room.maxShown }));
  for (const full of shownRows) { const i = creatures.findIndex((c) => c.id === full.id); if (i >= 0) creatures[i] = full; }
  const mineRow = shared.myId() ? shownRows.find((r) => r.id === shared.myId()) ?? null : null;
  if (mineRow && G.room.addResident(mineRow)) fragments++;
  for (const row of shownRows) {
    if (row.id === mineRow?.id) continue;
    // one creature that cannot be built must never keep everybody else out of the room
    try { await addResident(row); } catch (err) { console.warn('resident skipped:', row.id, err); }
  }
  showRoomInfo();

  // other people arriving and learning, live
  shared.subscribe({
    onCreature: (row) => {
      if (creatures.some((c) => c.id === row.id)) return;
      creatures.unshift(row);
      showRoomInfo();
      addResident(row, { enter: true }).then((c) => { if (c) hud.toast(t('toast.newResident', { name: esc(nameOf(row)) }), 4); }).catch((err) => console.warn('newcomer skipped:', row.id, err));
    },
    onLearn: (l) => {
      if (learns.some((x) => x.learner === l.learner && x.teacher === l.teacher)) return;
      learns.push(l);
      showRoomInfo();
      const c = residents.get(l.learner);
      if (c && !c.busy) setCrowdDance(c);
      // the player's dance reached someone new, whoever handed it over
      if (S.me && parseMove(l).origin === S.me.id && l.learner !== S.me.id) {
        music.sfx.play('spread', { count: myLearners().length });
        hud.toast(t('toast.learned', { name: esc(rowOf(l.learner) ? nameOf(rowOf(l.learner)) : t('toast.someone')), move: esc(S.danceName) }), 5);
      }
    },
  });

  // ---------- title: the whole impossible room, showing its vibes off, and an invitation ----------
  const invitedBy = new URLSearchParams(location.search).get('from');
  G.roomFree = true; // the room keeps its own beat and changes vibe by itself until the player comes in
  stage.shotTo(titleShot(stage.camera.aspect), 0);
  G.room.startCarousel({ everySec: config.title.vibeEverySec });
  const learnerNames = mineRow ? (popularity(learns).get(mineRow.id)?.learners ?? []).map((id) => rowOf(id)).filter(Boolean).map(nameOf) : [];
  const title = hud.panel('title', mineRow ? `
    <div class="title-card">
      <p class="kicker">${esc(t('title.kicker'))}</p>
      <h1>${esc(t('app.name'))}</h1>
      <p class="whatif">${t('title.back', { name: esc(mineRow.name) })}<br/>${learnerNames.length ? `${t('title.backLearned', { n: learnerNames.length })}<br/>${esc(learnerNames.slice(0, 5).join(t('ui.listJoin')))}` : t('title.backNone')}</p>
      <button class="primary start">${esc(t('title.return'))}</button>
      <p class="fine"><button class="link another">${esc(t('title.another'))}</button></p>
    </div>` : `
    <div class="title-card">
      <p class="kicker">${invitedBy ? t('title.invited', { name: esc(invitedBy.slice(0, 16)) }) : esc(t('title.kicker'))}</p>
      <h1>${esc(t('app.name'))}</h1>
      <p class="whatif">${t('title.pitch')}</p>
      <button class="primary start">${esc(t('title.join'))}</button>
      <p class="fine">${esc(t('title.fine'))}</p>
    </div>`);
  await mark('title');
  let picked = 'another';
  if (!G.auto.enabled) {
    picked = await new Promise((resolve) => {
      title.querySelector('.start').addEventListener('click', () => resolve('start'), { once: true });
      title.querySelector('.another')?.addEventListener('click', () => resolve('another'), { once: true });
    });
    try { await music.start(); } catch (err) { console.warn('no sound:', err); } // a browser without audio still plays
    music.sfx.play('knock');
  }
  title.remove();
  // in through the door: the room settles on the song that is playing and the camera pushes inside
  G.roomFree = false;
  G.room.stopCarousel(G.song.id);
  stage.shotTo(ENTER_SHOT, G.auto.enabled ? 0 : ENTER_SHOT.sec);
  if (!G.auto.enabled && picked === 'another') shared.forgetMe();
  else if (!G.auto.enabled && mineRow) await comeBack(mineRow);
  if (!S.me) await makeCreature();
  await freePlay();

  // ---------- returning: the creature this browser made is already in the room ----------
  async function comeBack(row) {
    const me = await buildResident(row, { library: G.library, config });
    S.myId = row.id;
    S.name = row.name; S.personality = row.personality; S.signature = playable(row.signature_move);
    S.danceName = danceNameOf(row);
    const rep = repertoire(row, learns);
    S.known = [...new Set([S.signature, ...config.starterMoves, ...rep.map((m) => playable(m.base))])];
    for (const m of rep) S.owner[playable(m.base)] ??= m.origin;
    S.friends = [...new Set(learns.filter((l) => l.learner === row.id).map((l) => l.teacher))];
    music.setChoir(S.friends.map(rowOf).filter(Boolean).map(voiceOf));
    tuneToFriends();
    settle(me, row);
    await spawn(me, ...config.stage.me);
  }

  /** Common set-up once the player's creature exists as a row in the room. */
  function settle(me, row) {
    S.me = me; G.me = me; me.row = row;
    S.myColor = colorOf(row);
    me.setRing('#ffffff', config.room.ringRadius * 1.15, true);
    hud.nameTag(me, t('tag.you', { name: row.name }), 'mine');
    for (const id of S.friends) befriendLook(residents.get(id));
    for (const c of residents.values()) setCrowdDance(c);
    showRoomInfo();
    showWhoseWorld();
  }

  function befriendLook(c) {
    if (!c) return;
    c.setRing(FRIEND_RING, config.room.ringRadius, true);
    hud.nameTag(c, `♥ ${nameOf(c.row)}`, 'friend');
  }

  // ---------- whose world: every creature carries one in its heart (design/game-brief.md) ----------

  /** Photos of the player and its friends over the boombox, and the boombox button's label. */
  function showWhoseWorld() {
    if (!S.me) return;
    const people = [S.me.row, ...S.friends.map(rowOf).filter(Boolean)];
    G.room.setPortraits?.(people.map((row) => ({ id: row.id, name: nameOf(row), color: colorOf(row), picture: pictureOf(row) })), S.worldOf ?? null);
  }
  /** Turns the room into the world in a creature's heart, the wave spreading from where it stands. */
  function enterWorldOf(row, at, toastKey) {
    const heart = heartOf(row);
    S.worldOf = row.id;
    if (heart && heart.id !== G.song.id) {
      if (at) G.room.waveFrom(at.x, at.z);
      G.setSong(heart);
    }
    if (heart && toastKey) hud.toast(t(toastKey, { name: esc(nameOf(row)), vibe: esc(G.i18n.pick(heart, 'label')) }), 4);
    showWhoseWorld();
  }

  /** Adds a motion the V2Fun adapter returned to the library if it is not a bundled one. */
  async function usable(motion, name) {
    if (G.library.meta.has(motion.id)) return motion.id;
    const id = `ext-${G.library.meta.size}`;
    await G.library.loadExternal({ id, name }, motion.url);
    retag();
    return id;
  }

  // ---------- make a creature ----------
  async function makeCreature() {
    S.myId = newId(); // its id from the egg onwards, so its voice never changes
    const made = await new Promise((resolve) => {
      const c = mountCreate(G.ui, (result) => { c.destroy(); resolve(result); }, { t, shared: shared.mode === 'supabase' });
      if (G.auto.enabled && G.auto.stop === 'create') c.preview(G.auto.method);
      mark('create').then(() => { if (G.auto.enabled) c.quick(G.auto.method); });
    });
    S.name = made.name;
    S.method = made.method;
    S.personality = personalityFrom(made.method);
    music.sfx.play('select');

    // the AI's card: what it sees, and how the creature will dance
    let object = buildPuffy(made.picture, { mask: made.mask, fill: made.fill }, config.puffy);
    const pictureUrl = object.map.image.toDataURL('image/png');
    G.pending = { method: made.method, stats: object.stats };
    const looking = hud.panel('looking card', `<div class="spinner"></div><p>${esc(t('ai.looking'))}</p>`);
    const caption = await v2fun.captionImage(made.picture.toDataURL('image/png'), { language: t('ai.language') });
    looking.remove();
    // "its own arms and legs" only exists for creatures built from pieces
    const offered = made.shapes ? ['rigged', 'morph'] : Object.keys(config.bodyTypes).filter((id) => id !== 'rigged');
    const guess = suggestBodyType(caption, object.stats);
    S.bodyType = made.shapes ? 'rigged' : offered.includes(guess) ? guess : 'limb';
    await new Promise((resolve) => {
      const suggested = S.bodyType;
      const card = hud.panel('ai-card card', '');
      const render = () => {
        card.innerHTML = `
          <div class="ai-pic" style="background:${made.fill}"><img src="${pictureUrl}" alt="" /></div>
          <div class="ai-info">
            <h2>${esc(S.name)}</h2>
            <p class="ai-caption">${esc(t('ai.saw'))} <q>${esc(caption.caption)}</q></p>
            <p class="trait"><b>${esc(pt(S.personality, 'label'))}</b>${esc(pt(S.personality, 'blurb'))}</p>
            <h3>${esc(t('ai.howDance'))}</h3>
            <div class="body-types">${offered.map((id) => `
              <button class="body-type${id === S.bodyType ? ' on' : ''}" data-id="${id}">
                <b>${esc(t(`body.${id}.label`))}</b><small>${esc(t(`body.${id}.hint`))}</small>${id === suggested ? `<i>${esc(t('ai.pick'))}</i>` : ''}
              </button>`).join('')}</div>
            <button class="primary hatch">${esc(t('ai.hatch'))}</button>
          </div>`;
        for (const b of card.querySelectorAll('.body-type')) b.addEventListener('click', () => { S.bodyType = b.dataset.id; render(); });
        card.querySelector('.hatch').addEventListener('click', () => { card.remove(); resolve(); });
      };
      if (G.auto.enabled && offered.includes(G.auto.body)) S.bodyType = G.auto.body;
      render();
      mark('card').then(() => { if (G.auto.enabled) { card.remove(); resolve(); } });
    });

    // hatch: every step that calls V2Fun says so
    stage.setShot('close');
    // the shell wears the player's own drawing, taped on in their colour
    const eggColor = made.shapes?.find((p) => p.role === 'body')?.color || object.color;
    const egg = buildEgg(config.render, { picture: made.picture, color: eggColor });
    const [ex, ez] = config.stage.egg;
    egg.group.position.set(ex, 0, ez);
    stage.scene.add(egg.group);
    subject = { group: egg.group, height: config.room.tagHide.eggHeight };
    let excitement = 0, tapKick = 0;
    const eggTick = (dt) => { tapKick = Math.max(0, tapKick - dt * 2); egg.update(sched.time, Math.min(1, excitement + tapKick)); };
    G.ticks.add(eggTick);
    const onTap = () => { S.taps++; tapKick = 0.6; egg.tap(); music.sfx.play('eggTap', { index: S.taps, voice: myVoice() }); };
    stage.canvas.addEventListener('pointerdown', onTap);
    const usesShapes = !!made.shapes && S.bodyType !== 'morph';
    const steps = [
      { label: t('hatch.step.tidy'), v2: 'editImage' },
      { label: t('hatch.step.to3d'), v2: 'imageTo3D' },
      { label: t(`hatch.step.${usesShapes ? 'shapes' : S.bodyType === 'morph' ? 'morph' : S.bodyType === 'limb' ? 'limb' : 'rig'}`), v2: null },
    ];
    const list = hud.panel('hatch-steps chip-card', `<h3>${t('hatch.title', { name: esc(S.name) })}</h3><ol>${steps.map((s) => `<li><span>${esc(s.label)}</span>${s.v2 ? `<em>V2Fun${v2fun.state.mode === 'real' ? '' : ` · ${esc(t('v2.via.mock'))}`}</em>` : ''}</li>`).join('')}</ol><p>${esc(t('hatch.tap'))}</p>`);
    await mark('hatch');
    const items = list.querySelectorAll('li');
    let front = pictureUrl;
    for (let i = 0; i < steps.length; i++) {
      items[i].classList.add('now');
      const minimum = sched.wait(T.hatchStepSec);
      const s = steps[i];
      try {
        if (s.v2 === 'editImage') {
          // a scribble makes a poor 3D model: first redraw it as a clean, front-facing cartoon character
          S.v2.tidy = await v2fun.editImage([pictureUrl], 'Redraw this doodle as a clean front-facing cartoon character, full body, thick outline, flat colours, plain transparent background', { background: 'transparent' });
          front = S.v2.tidy.images?.[0] ?? pictureUrl;
        } else if (s.v2 === 'imageTo3D') {
          // the API wants its own result path (or a data URL), not this page's proxy address
          S.v2.model = await v2fun.imageTo3D(S.v2.tidy?.raw?.[0] ?? pictureUrl, {});
          if (S.v2.model.modelUrl && !usesShapes) {
            try { object = await loadGlbObject(S.v2.model.modelUrl, config.puffy.height); } catch (err) { console.warn('V2Fun model not usable, keeping the sticker body:', err); }
          }
        }
      } catch (err) { console.warn('hatch step failed, carrying on:', err); }
      await minimum;
      items[i].classList.remove('now');
      items[i].classList.add('done');
      excitement = (i + 1) / steps.length;
      egg.crack(excitement);
    }
    await sched.wait(0.5);
    stage.canvas.removeEventListener('pointerdown', onTap);
    music.sfx.play('eggCrack');
    list.remove();
    await sched.wait(egg.hatch()); // the shell bursts open; it keeps animating until it is gone
    G.ticks.delete(eggTick);
    stage.scene.remove(egg.group);
    egg.dispose();
    const me = new Creature({
      id: S.myId, name: S.name, bodyType: S.bodyType, library: G.library, config,
      ...(usesShapes ? { shapes: made.shapes } : { object }),
    });
    hud.banner(t('born.title', { name: S.name }), t('born.sub', { adj: pt(S.personality, 'adj') }), 3);
    subject = me;
    await spawn(me, ex, ez);
    G.room.greet(ex, ez, { color: eggColor }); // the furniture says hello
    me.setRing('#ffffff', config.room.ringRadius * 1.15, true);
    me.setMode('cheer');
    music.sfx.play('hatch');
    music.voice.say(S.personality, 'hatch', { seed: S.myId });
    say(me, line('first', S.personality), 3);
    await sched.wait(2.2);
    await mark('born');

    // its signature dance: its own, named by the player, and the one thing it will teach everyone else
    const sig = await pickSignature(me);
    S.signature = sig.base;
    S.danceName = sig.name;
    S.owner[S.signature] = S.myId;
    S.known = [...new Set([S.signature, ...config.starterMoves])];
    S.friends = [];

    // move in: the creature becomes a row everyone can see
    const row = await shared.addCreature({
      id: S.myId,
      name: S.name, made_with: S.method, body_type: S.bodyType, personality: S.personality, signature_move: S.signature,
      // the picture as it was made (see-through where there is no creature) and how to cut the body out of it,
      // so everyone rebuilds the same outline
      image: shrinkPicture(made.picture, config.room),
      parts: { color: eggColor, ...(made.shapes ? { shapes: made.shapes } : {}), dance_name: S.danceName, mask: made.mask, fill: made.fill },
      // only an address other browsers can open is worth saving
      model_url: /^https:\/\//.test(S.v2.model?.raw?.model ?? '') ? S.v2.model.raw.model : null,
    });
    // a room that hands out its own ids: everything that was keyed by the first id follows
    if (row.id !== S.myId) { S.owner[S.signature] = row.id; S.myId = row.id; }
    shared.rememberMe(row.id);
    creatures.unshift(row);
    me.id = row.id;
    settle(me, row);
    stage.setShot('wide');
    hud.banner(t('joined.title', { name: S.name }), t('joined.sub', { move: S.danceName }), 3.2);
    music.sfx.play('learn', { voice: voiceOf(row) });
    tuneToFriends();
    dance(me, [myDance(S.signature)], { exaggeration: 1.4 });
    // its piece of world is slapped onto the room, taped in its own colour
    // (a comet flies from the creature to the wall, and the camera goes to watch it land)
    const at = me.group.position;
    const piece = G.room.addResident(row, { fanfare: true, delaySec: 0.9, from: [at.x, 1.0, at.z] });
    if (piece && garmentOf(row)) hud.toast(t('fragment.mine', { name: esc(S.name), world: esc(garmentOf(row)) }), 4);
    const shot = piece && !G.auto.enabled ? G.room.fragmentShot(row.id, stage.camera.aspect) : null;
    if (shot) {
      stage.shotTo(shot, shot.sec);
      await sched.wait(shot.sec + shot.holdSec);
      stage.setShot('wide', shot.backSec);
    }
    // then it turns the whole room into the world in its heart, spreading out from where it stands
    enterWorldOf(row, at, 'heart.room');
    await sched.wait(2.6);
    await mark('joined');
  }

  /**
   * The signature-dance picker: described in a sentence (V2Fun motion search), filmed (V2Fun mocap),
   * or borrowed from the library. Whichever way, the dance is named and becomes the player's own.
   * @returns {Promise<{base: string, name: string}>}
   */
  function pickSignature(me) {
    return new Promise((resolve) => {
      const ids = config.dances.map((d) => d.id);
      const taken = new Set(ids.map((id) => moveName(id).toLowerCase()));
      const fallbackName = (id) => t('sig.defaultName', { name: S.name, move: moveName(id) });
      /** A name nobody else's dance has: the player's words, unless they are empty or a library dance's name. */
      const ownName = (raw, id) => { const name = String(raw ?? '').trim().slice(0, config.signatureNameMax); return name && !taken.has(name.toLowerCase()) ? name : fallbackName(id); };
      let chosen = null, note = '', name = '', named = false;
      const panel = hud.panel('signature card', '');
      const preview = (id, suggestion = '') => {
        chosen = id; note = '';
        if (!named) name = ownName(suggestion, id);
        me.face(0);
        dance(me, [{ base: id, origin: S.myId }], { exaggeration: 1.4 });
        render();
      };
      let tab = 'text', found = [], busy = '';
      const moveButtons = (list) => list.map((id) => `<button class="move${id === chosen ? ' on' : ''}" data-id="${id}"><b>${esc(moveName(id))}</b>${tagChips(id)}</button>`).join('');
      function render() {
        panel.innerHTML = `
          <div class="sig-head"><h3>${t('sig.title', { name: esc(S.name) })}</h3><p>${esc(t('sig.sub'))}</p></div>
          <div class="tabs">
            <button class="tab${tab === 'text' ? ' on' : ''}" data-t="text">${esc(t('sig.tab.text'))}</button>
            <button class="tab${tab === 'video' ? ' on' : ''}" data-t="video">${esc(t('sig.tab.video'))}</button>
            <button class="tab${tab === 'library' ? ' on' : ''}" data-t="library">${esc(t('sig.tab.library'))}</button>
          </div>
          <div class="sig-body">${tab === 'text' ? `
            <form class="sig-text"><input type="text" maxlength="40" placeholder="${esc(t('sig.placeholder'))}" /><button class="primary">${esc(t('sig.find'))}</button></form>
            <p class="fine">${esc(t('sig.textFine'))}</p>
            <div class="moves">${moveButtons(found)}</div>` : tab === 'video' ? `
            <label class="file-pick">${esc(t('sig.pickVideo'))}<input type="file" accept="video/*" capture="user" /></label>
            <p class="fine">${esc(t('sig.videoFine'))}</p>` : `
            <p class="fine">${esc(t('sig.libraryFine'))}</p>
            <div class="moves">${moveButtons(ids)}</div>`}
            <p class="sig-note">${busy ? `<span class="spinner small"></span>${esc(busy)}` : chosen ? t('sig.trying', { move: esc(name) }) : note ? esc(note) : ''}</p>
            ${chosen ? `<label class="sig-name">${esc(t('sig.nameLabel'))}<input type="text" class="dance-name" maxlength="${config.signatureNameMax}" value="${esc(name)}" /></label>` : ''}
          </div>
          <button class="primary confirm"${chosen ? '' : ' disabled'}>${esc(t('sig.confirm'))}</button>`;
        for (const b of panel.querySelectorAll('.tab')) b.addEventListener('click', () => { tab = b.dataset.t; render(); });
        for (const b of panel.querySelectorAll('.move')) b.addEventListener('click', () => preview(b.dataset.id));
        panel.querySelector('.sig-text')?.addEventListener('submit', (e) => { e.preventDefault(); const text = e.target.querySelector('input').value.trim(); if (text) search(text); });
        panel.querySelector('input[type=file]')?.addEventListener('change', (e) => { const f = e.target.files?.[0]; if (f) fromVideo(f); });
        panel.querySelector('.dance-name')?.addEventListener('input', (e) => { name = e.target.value; named = true; });
        panel.querySelector('.confirm').addEventListener('click', () => { if (chosen) { panel.remove(); resolve({ base: chosen, name: ownName(name, chosen) }); } });
      }
      async function search(text) {
        busy = t('sig.busySearch'); render();
        try {
          const res = await v2fun.searchMotions(text);
          found = [];
          for (const m of res.motions.slice(0, 3)) { try { found.push(await usable(m, text.slice(0, 10))); } catch (err) { console.warn('library motion not usable:', err); } }
          // nothing the search returned can be danced here: the built-in dances answer instead
          if (!found.length) found = (await v2fun.standIn.searchMotions(text)).motions.slice(0, 3).map((m) => m.id).filter((id) => G.library.meta.has(id));
          busy = '';
          // the dance is named after the player's own words
          if (found.length) preview(found[0], text.charAt(0).toUpperCase() + text.slice(1)); else { note = t('sig.noMotion'); render(); }
        } catch (err) { console.warn(err); busy = ''; render(); }
      }
      async function fromVideo(file) {
        busy = t('sig.busyVideo'); render();
        try {
          const video = v2fun.state.mode === 'real' ? await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); }) : file.name;
          const res = await v2fun.detectMotion(video, { start: 0, duration: 8 });
          let id;
          try { id = await usable(res.motions[0], t('sig.yourMove')); } catch (err) {
            console.warn('captured motion not usable, using the stand-in:', err);
            id = (await v2fun.standIn.detectMotion(file.name, { start: 0, duration: 8 })).motions[0].id;
          }
          busy = '';
          preview(id, t('sig.fromVideo', { name: S.name }));
        } catch (err) { console.warn(err); busy = ''; note = t('sig.noMotion'); render(); }
      }
      render();
      mark('signature').then(() => {
        if (!G.auto.enabled) return;
        const want = G.library.meta.has(G.auto.sig) ? G.auto.sig : 'whirl';
        panel.remove(); resolve({ base: want, name: fallbackName(want) });
      });
    });
  }

  // ---------- in the room: answer a dance, make a friend ----------
  async function freePlay() {
    const me = S.me;
    let busy = false;
    let unlocked = false;
    const goal = config.goal.friends;
    const jukeboxAt = Math.min(goal, config.goal.jukeboxFriends);
    const E = config.encounter;
    const showGoal = () => hud.setGoal(S.friends.length < goal ? t('goal.progress', { goal, n: S.friends.length }) : t('goal.done', { n: S.friends.length, m: S.known.length }));
    const idleDance = () => dance(me, S.known.slice(-3).map(myDance), { exaggeration: 1.35 });
    /** The boombox button: whose world the room is in, or the question. */
    const jukeboxLabel = () => { const who = S.worldOf ? (S.worldOf === S.me.row.id ? S.me.row : rowOf(S.worldOf)) : null; return who ? t('jukebox.nowWorld', { name: nameOf(who) }) : t(S.finale ? 'jukebox.change' : 'jukebox.pick'); };
    showGoal();
    stage.setShot('wide');
    dance(me, [myDance(S.signature), ...S.known.filter((id) => id !== S.signature).slice(0, 2).map(myDance)], { exaggeration: 1.35 });
    if (!S.friends.length) hud.toast(esc(t('toast.first')), 6);

    /** The resident nearest a point on screen, if any is close. */
    function residentAt(px, py) {
      let best = null, bestD = 70;
      for (const c of residents.values()) {
        if (c.busy || !c.group.visible) continue;
        const p = stage.project(c.headPosition(G.tmpV).setY(c.height * 0.55));
        const d = Math.hypot(p.x - px, p.y - py);
        if (p.visible && d < bestD) { bestD = d; best = c; }
      }
      return best;
    }
    let down = null;
    stage.canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
    stage.canvas.addEventListener('pointerup', (e) => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8 || busy) return;
      const r = stage.canvas.getBoundingClientRect();
      const c = residentAt(e.clientX - r.left, e.clientY - r.top);
      if (c) { visit(c); return; }
      // not a resident: the room's own things react to a tap, and the jukebox opens the song menu
      const hit = G.room.pick(e.clientX, e.clientY, stage.camera, stage.canvas);
      if (hit?.kind === 'jukebox' && unlocked) openJukebox();
      else if (hit?.kind === 'jukebox') hud.toast(esc(t('jukebox.locked', { goal: jukeboxAt, n: jukeboxAt })), 3);
      else if (hit?.kind === 'fragment' && hit.owner) { const owner = rowOf(hit.owner.id); const world = garmentOf(owner ?? { id: hit.owner.id, world: hit.world }); if (owner) hud.toast(world ? t('fragment.ownerWorld', { name: esc(nameOf(owner)), world: esc(world) }) : t('fragment.owner', { name: esc(nameOf(owner)) }), 3); }
    });

    function afterVisit() {
      if (S.friends.length >= jukeboxAt && !unlocked) {
        unlocked = true;
        music.sfx.play('jukebox');
        hud.banner(t('jukebox.lit'), t('jukebox.litSub'), 3.5);
      } else if (S.friends.length >= goal && !S.finale && !S.readyTold) {
        S.readyTold = true;
        hud.banner(t('jukebox.ready'), t('jukebox.readySub'), 3.5);
      }
      if (unlocked) hud.jukebox(jukeboxLabel(), openJukebox, !S.finale);
    }

    async function visit(c) {
      if (busy || c.busy) return;
      busy = true;
      hud.jukebox(null);
      let restore = () => {};
      try { restore = await encounter(c, (fn) => { restore = fn; }) ?? restore; } catch (err) { console.error(err); }
      restore();
      G.room.unfocus();
      stage.setShot('wide');
      setCrowdDance(c);
      me.face(0);
      idleDance();
      showGoal();
      busy = false;
      afterVisit();
    }

    /**
     * Clears the view of a meeting: residents standing between the pair and the camera, or on the spot the
     * player's creature walks to, duck out of sight until it is over.
     * @returns {() => void} Brings them back.
     */
    function clearStage(c, tx, tz) {
      const mid = (tx + c.group.position.x) / 2;
      const hidden = [];
      for (const o of residents.values()) {
        if (o === c || o.busy) continue;
        const { x, z } = o.group.position;
        const inFront = z > c.group.position.z + 0.15 && Math.abs(x - mid) < E.clearHalfWidth;
        const onSpot = Math.hypot(x - tx, z - tz) < E.sideOffset;
        if (!inFront && !onSpot) continue;
        const base = o.group.scale.x;
        hidden.push([o, base]);
        sched.tween(0.3, (k) => o.group.scale.setScalar(Math.max(0.001, base * (1 - k)))).then(() => { if (hidden.some(([h]) => h === o)) o.group.visible = false; });
      }
      return () => {
        for (const [o, base] of hidden.splice(0)) { o.group.visible = true; sched.tween(0.35, (k) => o.group.scale.setScalar(Math.max(0.001, base * backOut(k)))); }
      };
    }

    async function encounter(c, keep) {
      const row = c.row;
      const own = { base: row.signature_move, origin: row.id };
      const sig = playable(row.signature_move);
      // stand beside it on the camera's side, so both are seen whole, facing each other
      const side = c.group.position.x > 0 ? -1 : 1;
      const tx = Math.max(config.room.xMin, Math.min(config.room.xMax, c.group.position.x + side * E.sideOffset * 1.3));
      const tz = c.group.position.z + E.frontOffset;
      const midX = (tx + c.group.position.x) / 2, midZ = (tz + c.group.position.z) / 2;
      keep(clearStage(c, tx, tz));
      S.meeting = { x: midX, z: midZ, colors: [S.myColor, colorOf(row)] };
      stage.focusOn(midX, midZ);
      G.room.focus(midX, midZ);
      music.sfx.play('walk');
      await me.walkTo(tx, tz);
      me.lookAt(c.group.position.x, c.group.position.z, 0.6);
      c.lookAt(tx, tz, 0.6);
      me.setMode('watch');
      if (S.friends.includes(row.id)) {
        // already friends: dance its dance together
        dance(c, [own], { exaggeration: 1.4 });
        dance(me, [own], { exaggeration: 1.3 });
        speak(row, 'hello');
        say(c, t('say.again'));
        await sched.wait(beatsToSec(R.showBeats));
        return;
      }
      // it shows its own dance
      dance(c, [own], { exaggeration: 1.45 });
      hud.banner(t('dance.quote', { move: danceNameOf(row) }), t('meet.sub', { name: nameOf(row) }), beatsToSec(R.showBeats) * 0.8 / G.speed);
      music.sfx.play('approach', { voice: voiceOf(row) });
      // its calling-card tune comes a beat after its hello, so the two never talk over each other
      speak(row, 'show', { atBeat: Math.ceil(music.beats) + 1 });
      say(c, line('ask', row.personality), 3.2);
      await sched.wait(beatsToSec(R.showBeats));
      await mark(`meet${S.friends.length + 1}`);

      const wantTag = likedTag(row.personality, P);
      const want = t(`trait.${wantTag}`);
      let move = null;
      for (let attempt = 1; attempt <= R.tries; attempt++) {
        while (!move) {
          // taste is settled here, before any tapping: a move it would not like cannot be picked
          const liked = movesItLikes(S.known, tags, row.personality, P);
          const shown = [...liked, ...S.known.filter((id) => !liked.includes(id))].slice(0, 4);
          const pick = hud.choice({
            title: t('answer.title', { name: nameOf(row) }),
            subHtml: `${t('answer.sub', { name: esc(nameOf(row)), adj: esc(pt(row.personality, 'adj')), taste: esc(pt(row.personality, 'taste')) })}${liked.length ? '' : ` ${t('answer.cant', { tag: esc(want) })}`}`,
            cls: 'dances answer',
            options: [
              ...shown.map((id) => {
                const ok = liked.includes(id);
                const owner = S.owner[id] && S.owner[id] !== me.id ? rowOf(S.owner[id]) : null;
                const sub = !ok ? t('answer.wants', { name: nameOf(row), tag: want })
                  : id === S.signature ? t('answer.signature') : owner ? t('answer.learnedOwn', { owner: nameOf(owner) })
                    : S.owner[id] === me.id ? t('answer.invented') : t('answer.starter');
                return { id, title: t('dance.quote', { move: knownName(id) }), html: `<span class="tags">${tagChips(id)}</span>`, sub, disabled: !ok };
              }),
              { id: DESCRIBE, title: t('answer.describe'), cls: 'describe', html: '<em class="v2">V2Fun</em>', sub: t('answer.describeSub') },
              { id: '', title: t('answer.later'), cls: 'ghost', sub: t('answer.laterSub') },
            ],
          });
          await mark(`answer${S.friends.length + 1}`);
          if (G.auto.enabled) document.querySelector(`.choice .option[data-id="${(attempt === 1 && G.auto.miss) || !liked.length ? DESCRIBE : liked[0]}"]`)?.click();
          const picked = await pick;
          if (!picked) { music.sfx.play('back'); say(c, t('say.bye')); c.setMode('wave'); await sched.wait(1.2); return; }
          move = picked === DESCRIBE ? await describeMove(row, wantTag) : picked;
        }
        const hits = await rhythmRound(move, nameOf(row));
        const verdict = judgeResponse({ personality: row.personality, moveTags: tags[move] ?? [], hits }, P, R);
        S.lastVerdict = { ...verdict, hits, move, target: row.id };
        if (verdict.ok) { await becomeFriends(c, verdict, [midX, midZ]); return; }
        music.sfx.play('miss', { voice: voiceOf(row), streak: attempt }); // the miss sound carries its voice
        me.setMode('watch');
        say(c, t('say.noRhythm'), 3.2);
        await sched.wait(2.4);
        if (attempt < R.tries) { hud.toast(esc(t('toast.retry')), 2); }
      }
      say(c, t('say.giveUp'), 3);
      c.setMode('wave');
      await sched.wait(2.2);
    }

    /**
     * The player describes a new dance in a sentence and V2Fun's motion search finds it: the way out when
     * nothing the creature knows is to a resident's taste. The dance found is the player's from then on.
     * @returns {Promise<string|null>} The new move's id, or null when the player went back.
     */
    function describeMove(row, wantTag) {
      return new Promise((resolve) => {
        const want = t(`trait.${wantTag}`);
        const hint = t(`answer.placeholder.${G.i18n.has(`answer.placeholder.${wantTag}`) ? wantTag : 'mid'}`);
        const panel = hud.panel('describe-card card', `
          <h3>${esc(t('answer.describeTitle', { tag: want, name: nameOf(row) }))}</h3>
          <form><input type="text" maxlength="40" placeholder="${esc(hint)}" /><button class="primary">${esc(t('answer.describeGo'))}</button></form>
          <div class="row"><span class="fine status">${esc(t('answer.describeSub'))}</span><button class="link back" type="button">${esc(t('answer.describeBack'))}</button></div>`);
        const input = panel.querySelector('input'), status = panel.querySelector('.status');
        if (!G.auto.enabled) input.focus();
        panel.querySelector('.back').addEventListener('click', () => { panel.remove(); resolve(null); });
        panel.querySelector('form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const text = input.value.trim() || hint.replace(/^[^:：]*[:：]\s*|^e\.g\.\s*/i, '');
          input.disabled = true;
          status.innerHTML = `<span class="spinner small"></span>${esc(t('answer.describeBusy'))}`;
          const fits = (id) => (tags[id] ?? []).includes(wantTag) && !S.known.includes(id);
          let id = null;
          try {
            const res = await v2fun.searchMotions(text);
            for (const m of res.motions.slice(0, 4)) {
              try { const got = await usable(m, text.slice(0, 16)); if (fits(got)) { id = got; break; } } catch (err) { console.warn('library motion not usable:', err); }
            }
          } catch (err) { console.warn(err); }
          // the search always comes back with something it will like: the nearest dance of that kind
          id ??= config.dances.map((d) => d.id).find(fits) ?? null;
          if (!id) { panel.remove(); resolve(null); return; }
          S.known.push(id);
          S.owner[id] = me.id;
          music.sfx.play('learn', { voice: myVoice() });
          dance(me, [myDance(id)], { exaggeration: 1.45 });
          status.innerHTML = `<b>${esc(t('answer.describeGot', { move: moveName(id) }))}</b> · ${esc(t('answer.describeGotSub'))}`;
          await mark(`described${S.friends.length + 1}`);
          await sched.wait(1.6);
          panel.remove();
          resolve(id);
        });
        mark(`describe${S.friends.length + 1}`).then(() => { if (G.auto.enabled) panel.querySelector('form').requestSubmit(); });
      });
    }

    /** The player's creature dances `move` while the player taps the beat. Resolves with the number of hits. */
    function rhythmRound(move, name) {
      return new Promise((resolve) => {
        me.face(0.2);
        dance(me, [myDance(move)], { exaggeration: 1.45 });
        const first = Math.ceil(G.beats() + 0.25) + R.countIn;
        const start = first - R.countIn;
        const taps = [];
        // the tune steps back so the player's taps are the melody; the count-in is scheduled on the beat
        music.setFocus(true);
        if (!G.auto.enabled) for (let i = 0; i < R.countIn; i++) music.sfx.play('count', { index: i, atBeat: start + i });
        const bar = hud.rhythm({
          countIn: R.countIn, beats: R.beats, title: t('rhythm.title', { move: knownName(move), name }), tapLabel: t('rhythm.tap'), fine: t('rhythm.fine', { n: R.beats }),
          onTap: () => {
            const b = G.beats();
            taps.push(b);
            const on = b >= first - R.windowBeats && Math.abs(b - Math.round(b)) <= R.windowBeats;
            music.sfx.play(on ? 'hit' : 'tapOff', { index: Math.max(0, Math.min(R.beats - 1, Math.round(b) - first)) });
            me.lift.position.y += 0.05;
          },
        });
        const hitList = () => Array.from({ length: R.beats }, (_, i) => taps.some((tap) => Math.abs(tap - (first + i)) <= R.windowBeats));
        let lastIndex = -99;
        const tick = () => {
          const b = G.beats();
          // a dot lights on its beat (a hair early, for the eye), and the arrow slides towards it so the beat can be seen coming
          const index = Math.floor(b - start + R.dotLeadBeats);
          bar.sweep(b - start);
          if (G.auto.enabled && index !== lastIndex && index >= R.countIn && index < R.countIn + R.beats - (G.auto.sloppy ? 3 : 0)) taps.push(first + index - R.countIn);
          if (index !== lastIndex) { lastIndex = index; bar.set(index, hitList()); }
          if (b > first + R.beats - 1 + R.windowBeats + 0.2) {
            G.ticks.delete(tick);
            const hits = countHits(taps, first, R);
            music.setFocus(false);
            if (hits >= R.perfectHits) {
              music.sfx.play('perfect');
              if (S.meeting) G.room.perfect(S.meeting.x, S.meeting.z, { text: t('rhythm.perfect'), colors: S.meeting.colors });
            }
            bar.set(-1, hitList());
            mark(`rhythm${S.friends.length + 1}`).then(() => sched.wait(0.5)).then(() => { bar.remove(); resolve(hits); });
          }
        };
        G.ticks.add(tick);
      });
    }

    /** Saves a hand-over of a dance and keeps the local copy of the room in step. */
    async function saveLearn(learner, teacher, d) {
      const learn = { learner, teacher, move: encodeMove(d.base, d.origin) };
      try {
        if (!(await shared.recordLearn(learn))) return false;
        if (!learns.some((x) => x.learner === learner && x.teacher === teacher)) learns.push({ ...learn, created_at: new Date().toISOString() });
        return true;
      } catch (err) { console.warn('learn not saved:', err); return false; }
    }

    async function becomeFriends(c, verdict, at) {
      const row = c.row;
      const first = S.friends.length === 0;
      music.sfx.play('friend', { me: voiceOf(me.row), them: voiceOf(row) }); // a duet: both voices are in it
      G.room.celebrate(at[0], at[1], [S.myColor, colorOf(row)]);
      hud.bubble(c, '♥ ♥ ♥', 2 / G.speed, 'hearts');
      say(c, line('yes', row.personality), 3);
      if (first) hud.banner(t('friend.first'), '', 2.6 / G.speed);
      c.setMode('cheer');
      me.setMode('cheer');
      await sched.wait(first ? 2.4 : 1.6);
      // the gift: the dance it learned most recently, so a dance keeps travelling; its own when it has no other
      const d = danceToTeach(row, learns, [me.id, ...Object.values(S.owner)], S.known) ?? repertoire(row, learns)[0];
      const base = playable(d.base);
      const owner = rowOf(d.origin) ?? row;
      const passedOn = owner.id !== row.id;
      say(c, passedOn ? t('say.passOn', { owner: nameOf(owner) }) : t('say.teachOwn'));
      c.face(0); me.face(0);
      dance(c, [d], { exaggeration: 1.45 });
      dance(me, [d], { exaggeration: 1.3 });
      S.friends.push(row.id);
      music.addFriend(row.personality, row.id);
      tuneToFriends();
      if (!S.known.includes(base)) { S.known.push(base); S.owner[base] = d.origin; }
      befriendLook(c);
      await saveLearn(me.id, row.id, d);
      await sched.wait(beatsToSec(R.teachBeats) * 0.5);
      music.sfx.play('learn', { voice: voiceOf(row) });
      hud.banner(t('learned.title', { move: danceTitle(d) }), passedOn ? t('learned.sub', { owner: nameOf(owner), name: nameOf(row) }) : t('learned.subOwn', { name: nameOf(row) }), 3 / G.speed);
      await sched.wait(beatsToSec(R.teachBeats) * 0.5);
      // a perfect answer impresses an original resident so much it learns the player's dance back
      if (verdict.perfect && isNative(row) && !myLearners().includes(row.id)) {
        if (await saveLearn(row.id, me.id, myDance(S.signature))) {
          music.sfx.play('spread', { count: myLearners().length });
          hud.toast(t('toast.perfect', { name: esc(nameOf(row)), move: esc(S.danceName) }), 5);
        }
      }
      showRoomInfo();
      // and the room becomes the world in the new friend's heart
      enterWorldOf(row, c.group.position, 'heart.friend');
      if (unlocked) hud.jukebox(jukeboxLabel(), openJukebox, !S.finale && S.friends.length >= goal);
      await mark(`friend${S.friends.length}`);
    }

    // ---------- the ripple: the player's dance travels without being asked ----------
    /** Waits until the player is not in the middle of a meeting. */
    async function idle() { while (busy) await sched.wait(0.5); }

    /** One original resident walks over to learn `mine` from `teacher` (the player's creature, or a resident). */
    async function comeAndLearn(learner, teacher, mine) {
      learner.busy = true;
      const { x, z } = teacher.group.position;
      const side = learner.group.position.x < x ? -1 : 1;
      await learner.walkTo(Math.max(config.room.xMin, Math.min(config.room.xMax, x + side * E.sideOffset * 1.2)), z + 0.1);
      learner.lookAt(x, z, 0.5);
      learner.setMode('watch');
      say(learner, t('say.rippleAsk'), 3);
      speak(learner.row, 'hello');
      if (teacher !== me) dance(teacher, [mine], { exaggeration: 1.4 });
      await sched.wait(config.ripple.watchSec);
      const saved = await saveLearn(learner.id, teacher.id, mine);
      dance(learner, [mine], { exaggeration: 1.4 });
      learner.face(0);
      say(learner, t('say.rippleGot'), 2.6);
      if (saved) music.sfx.play('spread', { count: myLearners().length });
      showRoomInfo();
      await sched.wait(2.6);
      await learner.walkTo(learner.slot[0], learner.slot[1]);
      learner.face(0);
      dance(learner, [mine], { exaggeration: 1.35 }); // it keeps showing the new dance off for a while
      learner.busy = false;
      return saved;
    }

    /**
     * Within the first minute, with nothing asked of the player: a resident whose taste the player's dance
     * suits comes to learn it, and a little later another resident learns it from that one.
     */
    async function ripple() {
      const Rp = config.ripple;
      if (myLearners().length >= 2) return;
      const mine = myDance(S.signature);
      const free = () => [...residents.values()].filter((c) => isNative(c.row) && !c.busy && c.group.visible && !S.friends.includes(c.row.id) && !myLearners().includes(c.row.id));
      const near = (to) => (a, b) => a.group.position.distanceTo(to.group.position) - b.group.position.distanceTo(to.group.position);
      await sched.wait(Rp.firstSec);
      await idle();
      const fits = (c) => (tags[S.signature] ?? []).includes(likedTag(c.row.personality, P));
      const a = free().filter(fits).sort(near(me))[0] ?? free().sort(near(me))[0];
      if (!a) return;
      if (await comeAndLearn(a, me, mine)) hud.toast(t('ripple.first', { name: esc(nameOf(a.row)), move: esc(S.danceName) }), 5);
      await mark('ripple1');
      await sched.wait(Rp.secondSec);
      await idle();
      const b = free().filter((c) => c !== a).sort(near(a))[0];
      if (!b || a.busy) return;
      a.busy = true;
      const saved = await comeAndLearn(b, a, mine);
      a.busy = false;
      if (saved) hud.toast(t('ripple.second', { a: esc(nameOf(a.row)), b: esc(nameOf(b.row)) }), 6);
      await mark('ripple2');
      await sched.wait(Rp.secondSec);
      for (const c of [a, b]) if (!c.busy) setCrowdDance(c);
    }

    // ---------- a song is an atmosphere ----------
    async function openJukebox() {
      if (busy) return;
      busy = true;
      hud.jukebox(null);
      music.sfx.play('jukebox');
      const songTitle = (v) => (G.i18n.lang === 'zh' ? v.music.titleZh : v.music.titleEn) ?? v.music.title ?? '';
      const face = (row) => { const url = pictureOf(row); return url ? `<img class="face" src="${url}" alt="">` : `<span class="face" style="background:${colorOf(row)}">${esc(nameOf(row).slice(0, 1))}</span>`; };
      const people = [S.me.row, ...S.friends.map(rowOf).filter(Boolean)];
      const home = G.vibes.find((v) => v.id === 'cozy') ?? G.vibes[0];
      const options = people.map((row) => {
        const v = heartOf(row) ?? home;
        const now = S.worldOf === row.id;
        return {
          id: `${v.id}|${row.id}`, title: t(row.id === S.me.row.id ? 'jukebox.you' : 'jukebox.whose', { name: nameOf(row) }),
          sub: `${G.i18n.pick(v, 'label')} · ${songTitle(v)}`, html: face(row),
          badge: now ? t('jukebox.now') : '', cls: now ? 'current' : '',
        };
      });
      options.push({ id: `${home.id}|`, title: t('jukebox.home'), sub: t('jukebox.homeSub'), swatch: vibeSwatch(home.id)?.chip, badge: !S.worldOf ? t('jukebox.now') : '', cls: !S.worldOf ? 'current' : '' });
      const pick = hud.choice({ title: t('jukebox.title'), sub: t('jukebox.sub'), cls: 'songs whose', options });
      await mark(S.jukeboxSeen ? 'jukebox2' : 'jukebox');
      if (G.auto.enabled) {
        // a scripted run changes the world early, then puts its song on for the group dance
        const want = S.friends.length >= goal ? G.auto.song : G.vibes.find((v) => v.id !== G.auto.song && v.id !== G.song.id)?.id;
        const opts = [...document.querySelectorAll('.choice .option')];
        (opts.find((b) => b.dataset.id.startsWith(`${want}|`)) ?? opts.find((b) => !b.classList.contains('current')) ?? opts[0])?.click();
      }
      S.jukeboxSeen = true;
      const [songId, whoId] = String(await pick).split('|');
      const song = G.vibes.find((v) => v.id === songId) ?? G.vibes[0];
      const who = whoId ? rowOf(whoId) ?? (whoId === S.me.row.id ? S.me.row : null) : null;
      S.worldOf = who?.id ?? null;
      if (who) { const c = who.id === S.me.row.id ? S.me : residents.get(who.id); if (c) G.room.waveFrom(c.group.position.x, c.group.position.z); }
      G.setSong(song);
      showWhoseWorld();
      hud.banner(`♪ ${who ? t('jukebox.whose', { name: nameOf(who) }) : G.i18n.pick(song, 'label')}`, `${G.i18n.pick(song, 'label')} · ${songTitle(song)}`, 3);
      if (S.friends.length >= goal && !S.finale) await groupDance();
      else { await sched.wait(2.5); await mark('vibe'); }
      busy = false;
      hud.jukebox(jukeboxLabel(), openJukebox, !S.finale && S.friends.length >= goal);
    }

    /** Resolves on the next bar line (every fourth beat). */
    function nextBar() {
      return new Promise((resolve) => {
        const target = Math.ceil((G.beats() + 0.5) / 4) * 4;
        const tick = () => { if (G.beats() >= target) { G.ticks.delete(tick); resolve(); } };
        G.ticks.add(tick);
      });
    }

    /** The big moment, earned with friends: they gather round and the whole room starts on the same beat. */
    async function groupDance() {
      S.finale = true;
      stage.setShot('party');
      const [mx, mz] = config.stage.me;
      const spots = [[-1.0, 0.25], [1.0, 0.25], [-1.9, 0.05], [1.9, 0.05], [0, -0.9]];
      await Promise.all([
        me.walkTo(mx, mz + 0.35),
        ...S.friends.slice(0, spots.length).map((id, i) => { const c = residents.get(id); return c && !c.busy ? c.walkTo(mx + spots[i][0], mz + spots[i][1]) : null; }),
      ]);
      me.face(0);
      await nextBar();
      // on the bar line everyone starts from the top together: the room has never been this in step
      G.confetti.start();
      G.room.setParty(true);
      dance(me, [myDance(S.signature), ...S.known.filter((id) => id !== S.signature).slice(0, 3).map(myDance)], { exaggeration: 1.5 });
      for (const c of residents.values()) { if (c.busy) continue; setCrowdDance(c, { aligned: true }); c.face(0); }
      await sched.wait(4);
      await mark('together');
      await sched.wait(Math.max(0, T.togetherSec - 4));
      showShare();
      await mark('share');
    }

    // ---------- the dance card ----------
    function avatar(row, isMe = false) {
      // rows are cleaned when read (room/schema.js); everything is escaped here as well, so nothing a row
      // carries can become markup
      const picture = typeof row.image === 'string' && /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(row.image) && !isNative(row);
      const color = String(isMe ? S.myColor : colorOf(row));
      return `<span class="avatar" style="background:${/^#[0-9a-fA-F]{3,8}$/.test(color) ? color : '#ff8f6b'}">${picture ? `<img src="${esc(row.image)}" alt="" />` : esc(nameOf(row).slice(0, 1))}</span>`;
    }

    function showShare() {
      const hops = spreadOf(learns, me.id).map((h) => ({ learner: rowOf(h.learner), teacher: h.teacher === me.id ? null : rowOf(h.teacher) })).filter((h) => h.learner);
      const card = hud.panel('share card', `
        <button class="close" aria-label="${esc(t('share.close'))}">×</button>
        <h2>${t('share.title', { name: esc(S.name) })}</h2>
        <div class="dc-head">${avatar(me.row, true)}<div><b>${esc(t('share.dance', { move: S.danceName }))}</b><small>${t('share.stats', { f: S.friends.length, m: S.known.length })}</small></div></div>
        <h3>${esc(hops.length ? t('share.learnedHead', { n: hops.length }) : t('share.learnedNone'))}</h3>
        <ul class="dc-chain">${hops.map((h) => `<li>${avatar(h.learner)}<b>${esc(nameOf(h.learner))}</b><small>${esc(h.teacher ? t('share.from', { name: nameOf(h.teacher) }) : t('share.fromYou'))}</small></li>`).join('')}</ul>
        ${hops.length ? `<p class="fine">${t('share.look', { name: esc(S.name) })}</p>` : ''}
        <h3>${esc(t('share.call'))}</h3>
        <div class="end-actions">
          <button class="primary record">${esc(t('share.record', { sec: config.share.clipSec }))}</button>
          <button class="invite">${esc(t('share.invite'))}</button>
        </div>
        <p class="share-out fine">${esc(t(shared.mode === 'supabase' ? 'share.shared' : 'share.solo'))}</p>
        <p class="fine">${esc(t('share.stay'))}</p>`);
      const out = card.querySelector('.share-out');
      card.querySelector('.close').addEventListener('click', () => card.remove());
      card.querySelector('.invite').addEventListener('click', async () => {
        const url = `${location.origin}${location.pathname}?from=${encodeURIComponent(S.name)}`;
        try { await navigator.clipboard.writeText(url); out.textContent = t('share.copied'); } catch { out.innerHTML = `${esc(t('share.copyThis'))} <input readonly value="${esc(url)}" />`; }
      });
      card.querySelector('.record').addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
          const blob = await G.recordClip(config.share, (left) => { btn.textContent = t('share.recording', { left }); });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `dance-in-a-laundromat-${S.name}.${blob.type.includes('mp4') ? 'mp4' : 'webm'}`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          music.sfx.play('share', { voice: myVoice() });
          out.textContent = t('share.saved');
        } catch (err) { console.warn(err); out.textContent = t('share.noRecord'); }
        btn.disabled = false;
        btn.textContent = t('share.again', { sec: config.share.clipSec });
      });
    }

    ripple().catch((err) => console.warn('ripple stopped:', err));

    // a scripted run: befriend whoever is nearest, change the vibe once the jukebox lights, then the group dance
    if (G.auto.enabled) {
      let early = false;
      while (S.friends.length < goal) {
        const next = [...residents.values()]
          .filter((c) => !c.busy && !S.friends.includes(c.row.id))
          .sort((a, b) => a.group.position.distanceTo(me.group.position) - b.group.position.distanceTo(me.group.position))[0];
        if (!next) break;
        await visit(next);
        await sched.wait(0.8);
        if (unlocked && !early && S.friends.length < goal) { early = true; await openJukebox(); }
      }
      await idle();
      await openJukebox();
    } else {
      afterVisit();
    }
  }
}
