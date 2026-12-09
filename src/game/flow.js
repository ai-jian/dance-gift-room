/**
 * The whole experience as one script: title → create → AI card → hatch →
 * one day of visits → diary → party contest → dancing together → encore.
 * It owns the game state, asks rules.js for every outcome, and drives the
 * stage, the creatures and the HUD. Player-facing copy lives here.
 *
 * Implements design/game-brief.md (Core loop, Features 1-7).
 */
import { mountCreate } from '../ui/create.js';
import { esc } from '../ui/hud.js';
import { Creature } from '../creatures/creature.js';
import { buildPuffy } from '../creatures/puffy.js';
import { loadGlbObject } from '../creatures/glbObject.js';
import { buildEgg, buildFriend, buildItem } from '../creatures/friends.js';
import { directorPlan, learnDance, personalityFrom, scoreContest, suggestBodyType, visitOutcome } from './rules.js';
import { writeDiary } from './diary.js';

const REASONS = {
  owner: '这是我的舞！！你记住了！',
  big: '动作好大，我喜欢！',
  small: '轻轻的，好舒服……',
  new: '新学的舞！再跳一遍！',
  plain: '这支我白天就看过啦。',
  tooBig: '有、有点吓到我了……',
  tooSmall: '再用力一点嘛！',
};
const FIRST_WORDS = { lively: '哇——！我能动了！', shy: '……外面好亮。你好。', curious: '这是哪里？那是什么？这个呢？' };
const DAY_CLOCKS = ['上午', '中午', '下午'];
const energyWords = (e) => (e < 0.42 ? '动作小小的' : e < 0.7 ? '动作不大不小' : '动作很大');
const hearts = (n) => '♥'.repeat(n) + '♡'.repeat(5 - n);
const backOut = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;

/** Small 2D icon of a carried item, as a data URL. */
function itemIcon(id) {
  const c = document.createElement('canvas');
  c.width = 96; c.height = 96;
  const g = c.getContext('2d');
  g.translate(48, 48);
  g.lineWidth = 4; g.strokeStyle = '#2a1f1d'; g.lineJoin = 'round';
  if (id === 'flower') {
    g.fillStyle = '#ff9aa8';
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; g.beginPath(); g.arc(Math.cos(a) * 19, Math.sin(a) * 19, 15, 0, Math.PI * 2); g.fill(); g.stroke(); }
    g.fillStyle = '#ffd24d'; g.beginPath(); g.arc(0, 0, 12, 0, Math.PI * 2); g.fill(); g.stroke();
  } else if (id === 'record') {
    g.fillStyle = '#2f2626'; g.beginPath(); g.arc(0, 0, 36, 0, Math.PI * 2); g.fill(); g.stroke();
    g.strokeStyle = '#6b5a55'; g.lineWidth = 2; for (const r of [28, 22]) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = '#ff8f6b'; g.beginPath(); g.arc(0, 0, 13, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff6e6'; g.beginPath(); g.arc(0, 0, 3, 0, Math.PI * 2); g.fill();
  } else if (id === 'yarn') {
    g.fillStyle = '#5aa7ff'; g.beginPath(); g.arc(0, 0, 32, 0, Math.PI * 2); g.fill(); g.stroke();
    g.strokeStyle = '#cfe6ff'; g.lineWidth = 3;
    for (const a of [0.3, 1.1, 2.0]) { g.beginPath(); g.ellipse(0, 0, 31, 12, a, 0, Math.PI * 2); g.stroke(); }
    g.strokeStyle = '#5aa7ff'; g.lineWidth = 4; g.beginPath(); g.moveTo(26, 20); g.quadraticCurveTo(44, 30, 36, 42); g.stroke();
  } else {
    g.fillStyle = '#ffd24d'; g.beginPath(); g.moveTo(0, -38); g.lineTo(28, -8); g.lineTo(0, 38); g.lineTo(-28, -8); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#fff6c8'; g.lineWidth = 3; g.beginPath(); g.moveTo(-28, -8); g.lineTo(28, -8); g.moveTo(0, -38); g.lineTo(-8, -8); g.lineTo(0, 38); g.stroke();
  }
  return c.toDataURL();
}

/**
 * Runs the game once, start to finish.
 * @param {object} G Game context built in main.js: config, stage, sched, hud, music, library,
 *   libraryReady, v2fun, room, worlds, confetti, ui (overlay root), auto, state, creatures.
 */
export async function runGame(G) {
  const { config, stage, sched, hud, music, v2fun, room } = G;
  const S = G.state;
  const T = config.timing;
  const danceMeta = (id) => G.library.meta.get(id);
  const say = (creature, text, sec = T.bubbleSec, cls = '') => hud.bubble(creature, esc(text), sec / G.speed, cls);

  /** Marks progress; a scripted run can stop here. */
  async function mark(name) {
    S.stage = name;
    if (G.auto.stop === name) { G.speed = 1; await new Promise(() => {}); }
  }
  const photo = (caption) => { S.photos.push({ src: stage.snapshot(), caption }); };
  function spawn(creature, x, z) {
    creature.setPosition(x, z);
    stage.scene.add(creature.group);
    G.creatures.push(creature);
    const base = creature.group.scale.x;
    return sched.tween(0.55, (k) => creature.group.scale.setScalar(Math.max(0.001, base * backOut(k))));
  }

  // ---------- title ----------
  await mark('title');
  if (!G.auto.enabled) {
    const title = hud.panel('title', `
      <div class="title-card">
        <p class="kicker">One Room, Infinite Worlds</p>
        <h1>舞礼小屋</h1>
        <p class="whatif">如果你最爱的东西能活过来，<br/>在一间小房间里交朋友，<br/>还把友情跳成一支舞？</p>
        <button class="primary start" disabled>正在搬进小屋…</button>
        <p class="fine">约 3 分钟 · 有音乐 · 你只需要做三个小决定</p>
      </div>`);
    const btn = title.querySelector('.start');
    await G.libraryReady;
    btn.disabled = false;
    btn.textContent = '开始';
    await new Promise((r) => btn.addEventListener('click', r, { once: true }));
    music.start();
    title.remove();
  }
  await G.libraryReady;

  // ---------- create ----------
  const made = await new Promise((resolve) => {
    const c = mountCreate(G.ui, (result) => { c.destroy(); resolve(result); });
    if (G.auto.enabled && G.auto.stop === 'create') c.preview(G.auto.method);
    mark('create').then(() => { if (G.auto.enabled) c.quick(G.auto.method); });
  });
  S.name = made.name;
  S.method = made.method;
  S.personality = personalityFrom(made.method);
  music.sfx('pop');

  // ---------- the AI's card ----------
  let object = buildPuffy(made.picture, { mask: made.mask, fill: made.fill }, config.puffy);
  const pictureUrl = object.map.image.toDataURL('image/png');
  G.pending = { method: made.method, stats: object.stats };
  const looking = hud.panel('looking card', '<div class="spinner"></div><p>AI 正在认真看它……</p>');
  const caption = await v2fun.captionImage(made.picture.toDataURL('image/png'), { language: 'Chinese' });
  looking.remove();
  S.bodyType = suggestBodyType(caption, object.stats);
  await new Promise((resolve) => {
    const suggested = S.bodyType;
    const card = hud.panel('ai-card card', '');
    const render = () => {
      const p = config.personalities[S.personality];
      card.innerHTML = `
        <div class="ai-pic" style="background:${made.fill}"><img src="${pictureUrl}" alt="" /></div>
        <div class="ai-info">
          <h2>${esc(S.name)}</h2>
          <p class="ai-caption">AI 看了看：<q>${esc(caption.caption)}</q></p>
          <p class="trait"><b>${esc(p.label)}</b>${esc(p.blurb)}</p>
          <h3>它要怎么跳？</h3>
          <div class="body-types">${Object.entries(config.bodyTypes).map(([id, b]) => `
            <button class="body-type${id === S.bodyType ? ' on' : ''}" data-id="${id}">
              <b>${esc(b.label)}</b><small>${esc(b.hint)}</small>${id === suggested ? '<i>AI 建议</i>' : ''}
            </button>`).join('')}</div>
          <button class="primary hatch">放进蛋里，开始孵化</button>
        </div>`;
      for (const b of card.querySelectorAll('.body-type')) b.addEventListener('click', () => { S.bodyType = b.dataset.id; render(); });
      card.querySelector('.hatch').addEventListener('click', () => { card.remove(); resolve(); });
    };
    if (G.auto.enabled && G.auto.body) S.bodyType = G.auto.body;
    render();
    mark('card').then(() => { if (G.auto.enabled) { card.remove(); resolve(); } });
  });

  // ---------- hatch ----------
  stage.setShot('close');
  const egg = buildEgg(config.render);
  const [ex, ez] = config.stage.egg;
  egg.group.position.set(ex, 0, ez);
  stage.scene.add(egg.group);
  let excitement = 0, tapKick = 0;
  G.tick = (dt) => { tapKick = Math.max(0, tapKick - dt * 2); egg.update(sched.time, Math.min(1, excitement + tapKick)); };
  const onTap = () => { S.taps++; tapKick = 0.6; music.sfx('pop'); };
  stage.canvas.addEventListener('pointerdown', onTap);
  const own = S.bodyType === 'rigged' || S.bodyType === 'quad';
  const steps = [
    { label: '把画稿整理成一张干净的贴纸', v2: 'editImage' },
    { label: '把它吹成立体的', v2: 'imageTo3D' },
    { label: own ? '给它的手脚装上骨骼' : S.bodyType === 'morph' ? '让它变得软软弹弹' : '长出小手小脚', v2: own ? 'animateModel' : null },
    { label: '从动作库里找它的第一支舞', v2: 'searchMotions' },
  ];
  const list = hud.panel('hatch-steps chip-card', `<h3>正在孵化 ${esc(S.name)}</h3><ol>${steps.map((s) => `<li><span>${esc(s.label)}</span>${s.v2 ? '<em>V2Fun</em>' : ''}</li>`).join('')}</ol><p>敲敲蛋，它会更着急出来。</p>`);
  await mark('hatch');
  const items = list.querySelectorAll('li');
  for (let i = 0; i < steps.length; i++) {
    items[i].classList.add('now');
    const minimum = sched.wait(T.hatchStepSec);
    const s = steps[i];
    try {
      if (s.v2 === 'editImage') {
        S.v2.tidy = await v2fun.editImage([pictureUrl], 'clean cartoon sticker of this character, thick outline, transparent background', { background: 'transparent' });
      } else if (s.v2 === 'imageTo3D') {
        S.v2.model = await v2fun.imageTo3D(pictureUrl, {});
        if (S.v2.model.modelUrl) {
          try { object = await loadGlbObject(S.v2.model.modelUrl, config.puffy.height); } catch (err) { console.warn('V2Fun model not usable, keeping the sticker body:', err); }
        }
      } else if (s.v2 === 'animateModel') {
        S.v2.rig = await v2fun.animateModel(S.v2.model?.raw?.rigged ?? pictureUrl, 'motions/first-dance.bvh');
      } else if (s.v2 === 'searchMotions') {
        S.v2.first = await v2fun.searchMotions(`${config.personalities[S.personality].label}的小生物的第一支舞`);
      }
    } catch (err) { console.warn('hatch step failed, carrying on:', err); }
    await minimum;
    items[i].classList.remove('now');
    items[i].classList.add('done');
    excitement = (i + 1) / steps.length;
  }
  await sched.wait(0.6);
  stage.canvas.removeEventListener('pointerdown', onTap);
  music.sfx('crack');
  list.remove();
  G.tick = null;
  stage.scene.remove(egg.group);
  const me = new Creature({ id: 'me', name: S.name, bodyType: S.bodyType, object, library: G.library, config });
  G.me = me;
  S.known = [...config.startDances];
  hud.banner(`${S.name} 出生了！`, config.personalities[S.personality].label + '的小家伙', 3);
  await spawn(me, ex, ez);
  hud.nameTag(me, S.name);
  music.intensity = 1;
  me.startDance([G.library.highlight(S.known[0])], { exaggeration: 1.4 });
  say(me, FIRST_WORDS[S.personality], 3);
  await sched.wait(3.4);
  photo(`${S.name}出生的第一支舞`);
  await mark('born');
  me.stopDance('idle');
  music.intensity = 0;

  // ---------- morning: one thing to carry ----------
  stage.setShot('wide');
  hud.setClock('第 1 天 · 早上');
  await me.walkTo(...config.stage.centre);
  me.face(0);
  const itemPick = hud.choice({
    title: `今天让 ${S.name} 带什么出门？`,
    sub: '带的东西会决定谁最喜欢它。你只能选一样，然后就只能看着了。',
    cls: 'items',
    options: config.items.map((it) => ({ id: it.id, title: it.name, html: `<img src="${itemIcon(it.id)}" alt="" />` })),
  });
  await mark('morning');
  if (G.auto.enabled) document.querySelector(`.choice .option[data-id="${G.auto.item}"]`)?.click();
  S.item = await itemPick;
  const item = config.items.find((i) => i.id === S.item);
  me.setItem(buildItem(S.item, config.render));
  music.sfx('chime');
  say(me, '出发——咦，有人敲门？');
  await sched.wait(1.6);

  // ---------- the day: friends visit ----------
  const [px, pz] = config.stage.player, [fx, fz] = config.stage.friend, [dx, dz] = config.stage.door;
  const levels = config.friendship.levels;
  music.intensity = 1;
  for (let i = 0; i < config.friends.length; i++) {
    const def = config.friends[i];
    const world = config.worlds[def.world];
    const out = visitOutcome(def, S.item, S.personality, config.friendship);
    const dance = danceMeta(def.dance);
    hud.setClock(`第 1 天 · ${DAY_CLOCKS[i % DAY_CLOCKS.length]}`);
    room.setDoor(def.color);
    stage.setShot('door');
    music.sfx('chime');
    hud.banner('咚咚咚', `门后面是${def.from}`, 2.2 / G.speed);
    const friend = buildFriend(def, G.library, config);
    G.friends.push(friend);
    await sched.wait(0.9);
    await spawn(friend, dx, dz + 0.5);
    hud.nameTag(friend, def.name);
    await Promise.all([friend.walkTo(fx, fz), me.walkTo(px, pz)]);
    stage.setShot('meet');
    room.setDoor(null);
    me.lookAt(fx, fz); friend.lookAt(px, pz);
    hud.ladder(def, levels, 0);

    // 1 · hello
    friend.setMode('wave');
    say(friend, def.hello, T.ladderGreetSec);
    hud.ladder(def, levels, 1);
    await sched.wait(T.ladderGreetSec * 0.55);
    me.setMode('wave');
    await sched.wait(T.ladderGreetSec * 0.45);
    say(friend, def[`${out.reaction}Line`]);
    if (out.reaction === 'love') { music.sfx('heart'); hud.bubble(friend, '♥ ♥ ♥', 2 / G.speed, 'hearts'); }
    await sched.wait(T.bubbleSec);
    me.setMode('idle'); friend.setMode('idle');
    let top = levels[0];

    // 2 · copies you
    if (out.level >= 2) {
      hud.ladder(def, levels, 2);
      music.sfx('pop');
      me.face(0.25);
      me.startDance([G.library.highlight(S.known[0])]);
      await sched.wait(T.ladderMimicSec * 0.35);
      say(friend, '我也会！看我学你——', 2);
      friend.face(-0.25);
      friend.startDance([G.library.highlight(S.known[0])], { time: me.dance.time });
      await sched.wait(T.ladderMimicSec * 0.65);
      top = levels[1];
    }
    // 3 · shows the signature dance
    if (out.level >= 3) {
      hud.ladder(def, levels, 3);
      music.sfx('chime');
      me.stopDance('watch'); me.lookAt(fx, fz, 0.5);
      friend.face(0);
      friend.startDance([G.library.highlight(def.dance)], { exaggeration: 1.45 });
      hud.banner(`《${dance.name}》`, `${def.name}的招牌舞`, T.ladderShowSec * 0.7 / G.speed);
      S.seen.add(def.dance);
      await sched.wait(T.ladderShowSec);
      top = levels[2];
    }
    // 4 · teaches you: the gift
    if (out.level >= 4) {
      hud.ladder(def, levels, 4);
      say(friend, '来，跟着我！');
      me.face(0);
      me.startDance([G.library.highlight(def.dance)], { time: friend.dance.time, exaggeration: 1.1 });
      await sched.wait(T.ladderTeachSec);
      music.sfx('gift');
      hud.banner('收到礼物：一支舞', `《${dance.name}》——${def.name}教的`, 3 / G.speed);
      S.offers.push(def.dance);
      top = levels[3];
      photo(`${def.name}教我跳《${dance.name}》`);
      await sched.wait(1.8);
    } else {
      photo(out.level >= 3 ? `${def.name}给我跳《${dance.name}》` : out.level >= 2 ? `${def.name}在学我` : `${def.name}来打招呼`);
      if (out.level === 3) say(friend, '下次……也许教你。');
      else say(friend, '下次带点我喜欢的东西来呀。');
      await sched.wait(1.6);
    }
    await mark(`visit${i + 1}`);

    // leaves a piece of their world
    me.stopDance('idle'); friend.stopDance('wave');
    me.lookAt(fx, fz); friend.lookAt(px, pz);
    say(friend, `我留一小块${def.from}给你！`);
    G.worlds[def.world].show();
    music.sfx('pop');
    hud.toast(`<b>${esc(def.name)}</b> 在房间里留下了一小块 <b>${esc(world.name)}</b>`, 3.5);
    S.visits.push({ id: def.id, name: def.name, from: def.from, world: world.name, level: out.level, reaction: out.reaction, danceName: dance.name, top });
    await sched.wait(1.9);
    room.setDoor(def.color);
    await friend.walkTo(dx, dz + 0.5);
    hud.untrack(friend);
    friend.group.visible = false;
    room.setDoor(null);
    hud.ladder(null);
  }
  me.setItem(null);

  // ---------- evening: the diary ----------
  await me.walkTo(...config.stage.centre);
  me.face(0);
  room.setMood('night');
  music.intensity = 0;
  hud.setClock('第 1 天 · 晚上');
  stage.setShot('close');
  await sched.wait(1.2);
  const d = writeDiary({ name: S.name, personality: S.personality, taps: S.taps, itemName: item.name, visits: S.visits });
  const ranked = await v2fun.rankTexts(`${S.name}今天交到了朋友，学到了舞蹈，睡前最想写下的一句话`, d.closings, 1);
  music.sfx('page');
  const book = hud.panel('diary', `
    <div class="diary-page">
      <h2>${esc(d.title)}</h2>
      <div class="diary-text">${d.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="closing">${esc(ranked.ranked[0] ?? d.closings[0])}</p></div>
      <div class="diary-photos">${S.photos.map((p, i) => `<figure style="--tilt:${(i % 2 ? 1 : -1) * (1.5 + (i % 3))}deg"><img src="${p.src}" alt="" /><figcaption>${esc(p.caption)}</figcaption></figure>`).join('')}</div>
      <div class="diary-decision"></div>
    </div>`);
  await mark('diary');
  const decision = book.querySelector('.diary-decision');
  for (const offer of S.offers) {
    const meta = danceMeta(offer);
    const teacher = config.friends.find((f) => f.dance === offer);
    const picked = await new Promise((resolve) => {
      decision.innerHTML = `
        <h3>要学会《${esc(meta.name)}》吗？</h3>
        <p>${esc(teacher.name)}教的，${energyWords(meta.energy)}。可是 ${esc(S.name)} 一次只记得住 ${config.slots} 支舞——学一支，就要放下一支。</p>
        <div class="decision-options">
          ${S.known.map((k) => `<button data-drop="${k}">放下《${esc(danceMeta(k).name)}》，学它<small>${energyWords(danceMeta(k).energy)}</small></button>`).join('')}
          <button data-drop="" class="ghost">先不学，留在回忆里</button>
        </div>`;
      for (const b of decision.querySelectorAll('button')) b.addEventListener('click', () => resolve(b.dataset.drop));
      mark('learn').then(() => { if (G.auto.enabled) resolve(G.auto.learn ? S.known[0] : ''); });
    });
    if (picked) { S.known = learnDance(S.known, offer, picked, config.slots); music.sfx('gift'); }
  }
  await new Promise((resolve) => {
    decision.innerHTML = `
      <h3>${S.offers.length ? `现在 ${esc(S.name)} 会跳：` : '今天没有人教新舞'}</h3>
      <p>${S.offers.length ? S.known.map((k) => `《${esc(danceMeta(k).name)}》`).join(' 和 ') : `带对东西，朋友会更喜欢它。不过 ${esc(S.name)} 还会跳：${S.known.map((k) => `《${esc(danceMeta(k).name)}》`).join(' 和 ')}`}。明天有派对。</p>
      <div class="decision-options"><button class="primary">合上日记，晚安</button></div>`;
    decision.querySelector('button').addEventListener('click', resolve);
    if (G.auto.enabled) resolve();
  });
  book.remove();
  music.sfx('page');

  // ---------- day 2: the party ----------
  room.setMood('party');
  hud.setClock('第 2 天 · 派对');
  hud.banner('第 2 天 · 派对！', '朋友们都回来了，还带来了一位新客人', 3);
  stage.setShot('party');
  music.intensity = 1;
  const guestDef = config.guest;
  const guest = buildFriend(guestDef, G.library, config);
  G.friends.push(guest);
  const audience = G.friends;
  const spots = config.stage.audience;
  for (let i = 0; i < audience.length; i++) {
    const f = audience[i];
    const [ax, az] = spots[i % spots.length];
    room.setDoor(f.def.color);
    if (f === guest) {
      await spawn(f, dx, dz + 0.5);
      say(f, guestDef.hello);
      G.worlds[guestDef.world].show();
    } else {
      f.group.visible = true;
      f.setPosition(dx, dz + 0.5);
    }
    hud.nameTag(f, f.def.name);
    f.walkTo(ax, az).then(() => f.face(0).setMode('watch'));
    await sched.wait(0.7);
  }
  room.setDoor(null);
  await sched.wait(2.4);
  const dancePick = hud.choice({
    title: `${S.name} 上台跳哪一支？`,
    sub: '观众口味不一样：害羞的喜欢小动作，活泼的喜欢大动作，好奇的喜欢新学的舞。跳到谁的招牌舞，谁会特别开心。',
    cls: 'dances',
    options: S.known.map((k) => {
      const m = danceMeta(k);
      const teacher = config.friends.find((f) => f.dance === k);
      return { id: k, title: `《${m.name}》`, sub: `${teacher ? `${teacher.name}教的` : '自己的舞'} · ${energyWords(m.energy)}` };
    }),
  });
  await mark('party');
  if (G.auto.enabled) document.querySelector(`.choice .option[data-id="${S.known.includes(G.auto.dance) ? G.auto.dance : S.known[S.known.length - 1]}"]`)?.click();
  S.contestDance = await dancePick;
  const performed = danceMeta(S.contestDance);
  stage.setShot('meet');
  hud.banner(`《${performed.name}》`, `${S.name} 上台了`, 2.4);
  for (const f of audience) f.setMode('watch');
  me.startDance([G.library.highlight(S.contestDance)], { exaggeration: 1.5 });
  await sched.wait(T.performSec);
  stage.setShot('party');
  me.stopDance('idle');
  const result = scoreContest(audience.map((f) => f.def), performed, config.contest);
  S.result = result;
  for (let i = 0; i < audience.length; i++) {
    const f = audience[i];
    const sc = result.scores[i];
    say(f, REASONS[sc.reason], 6);
    hud.bubble(f, hearts(sc.hearts), 60, 'score');
    music.sfx('heart');
    f.setMode(sc.hearts >= 4 ? 'cheer' : 'watch');
    await sched.wait(1.3);
  }
  hud.banner(result.title, `${result.total} / ${result.max} 颗心 · ${result.line}`, 4);
  music.sfx('gift');
  me.setMode('cheer');
  await mark('score');
  await sched.wait(3.6);

  // ---------- everyone dances ----------
  hud.clearBubbles();
  hud.banner('大家一起跳！', `《${performed.name}》`, 3);
  G.confetti.start();
  const together = [G.library.highlight(S.contestDance)];
  me.face(0);
  me.startDance(together, { exaggeration: 1.5 });
  for (const f of audience) { f.face(0); f.startDance(together, { exaggeration: 1.35 }); }
  await sched.wait(4);
  photo('派对上大家一起跳');
  await mark('together');
  await sched.wait(Math.max(0, T.togetherSec - 4));

  // ---------- ending and encore ----------
  const status = (id) => (S.known.includes(id) ? ['learned', '会跳'] : S.seen.has(id) || S.offers.includes(id) ? ['seen', '看过'] : config.startDances.includes(id) ? ['seen', '放下了'] : id === guestDef.dance ? ['locked', '下次派对'] : ['locked', '还没见过']);
  const end = hud.panel('ending card', `
    <img class="postcard" alt="" hidden />
    <h2>${esc(result.title)}</h2>
    <p class="end-line">${esc(S.name)} 用《${esc(performed.name)}》拿到了 ${result.total} / ${result.max} 颗心。${esc(result.line)}</p>
    <h3>舞蹈收藏册</h3>
    <ul class="collection">${config.dances.map((dn) => { const [cls, label] = status(dn.id); const owner = [...config.friends, guestDef].find((f) => f.dance === dn.id); return `<li class="${cls}"><b>${cls === 'locked' ? '？？？' : `《${esc(dn.name)}》`}</b><small>${owner ? esc(owner.name) : esc(S.name)} · ${label}</small></li>`; }).join('')}</ul>
    <h3>安可 · 导演模式</h3>
    <p class="fine">用一句话告诉 ${esc(S.name)} 怎么跳。它会从见过的舞步里拼一段即兴。</p>
    <form class="director"><input type="text" maxlength="40" placeholder="比如：开心地转圈，然后害羞地踮脚" /><button class="primary">跳！</button></form>
    <p class="director-out"></p>
    <div class="end-actions">
      <label class="file-pick ghost">上传一段跳舞视频，变成新舞步<input type="file" accept="video/*" /></label>
      <button class="ghost again">再养一只</button>
    </div>`);
  v2fun.generateImage(`A warm cartoon postcard: a small creature named ${S.name} dancing with its friends in a cosy room that is a collage of sea, desert, snow and night sky`, { size: '1152x864' })
    .then((img) => { const pc = end.querySelector('.postcard'); pc.src = img.images[0]; pc.hidden = false; })
    .catch((err) => console.warn('postcard failed:', err));
  await mark('end');
  const outLine = end.querySelector('.director-out');
  const vocabulary = () => [...new Set([...S.known, ...S.seen, ...S.offers, ...config.startDances, ...S.extra])];
  async function direct(text) {
    outLine.textContent = '正在动作库里找……';
    const found = await v2fun.searchMotions(text);
    const vocab = vocabulary();
    let ids = found.motions.map((m) => m.id).filter((id) => vocab.includes(id));
    // a real search returns library files the game has not seen: try to add the best one
    if (!ids.length && found.via === 'real' && found.motions[0]) {
      try {
        const id = `lib-${S.extra.length}`;
        await G.library.loadExternal({ id, name: '动作库的新舞步' }, found.motions[0].url);
        S.extra.push(id); ids = [id];
      } catch (err) { console.warn('library motion not usable:', err); }
    }
    if (!ids.length) ids = vocab;
    const plan = directorPlan(text, ids, [...G.library.meta.values()], config.director);
    for (const f of G.friends) { f.stopDance('watch'); }
    me.startDance(plan.segments, { exaggeration: plan.exaggeration });
    outLine.textContent = `${S.name} 跳了：${plan.segments.map((s) => danceMeta(s.dance).name).join(' → ')}`;
    S.lastPlan = plan;
  }
  end.querySelector('.director').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = e.target.querySelector('input').value.trim();
    if (text) direct(text);
  });
  end.querySelector('.again').addEventListener('click', () => location.reload());
  end.querySelector('input[type=file]').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    outLine.textContent = '正在从视频里读动作……';
    const video = v2fun.state.mode === 'real' ? await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); }) : file.name;
    const res = await v2fun.detectMotion(video, { start: 0, duration: 8 });
    let id = res.motions[0]?.id;
    if (id && !G.library.meta.has(id)) {
      try { const nid = `video-${S.extra.length}`; await G.library.loadExternal({ id: nid, name: '你教的舞' }, res.motions[0].url); id = nid; } catch (err) { console.warn(err); id = null; }
    }
    if (!id) { outLine.textContent = '这段视频里没读到能用的动作。'; return; }
    S.extra.push(id);
    me.startDance([G.library.highlight(id)], { exaggeration: 1.4 });
    outLine.textContent = `${S.name} 学会了你教的：${danceMeta(id).name}${res.via === 'real' ? '' : '（替身动作：额度到账后会是视频里的你）'}`;
  });
  if (G.auto.enabled && G.auto.direct) await direct(G.auto.direct);
  await mark('encore');
}
