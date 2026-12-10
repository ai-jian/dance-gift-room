/** The listening clips rendered by render.mjs: each song, the transitions, the key effects and the voices. */
const me = { personality: 'lively', seed: 'me' };
const them = { personality: 'shy', seed: 'them' };
const friends = [
  { personality: 'shy', seed: 'f1' }, { personality: 'lively', seed: 'f2' }, { personality: 'curious', seed: 'f3' },
  { personality: 'spinny', seed: 'f4' }, { personality: 'bouncy', seed: 'f5' }, { personality: 'shy', seed: 'f6' },
];
const bars = (bpm, n) => +((n * 240) / bpm).toFixed(2);
const song = (id, bpm, n, about) => ({ name: `song-${id}`, about, spec: { vibe: id, seconds: bars(bpm, n) + 1.5, intensity: 3, choir: friends.slice(0, 4) } });
const sfx = (name, seconds, args, about, vibe = 'cozy') => ({ name: `sfx-${name}`, about, spec: { vibe, seconds, music: false, script: [{ t: 0.1, do: 'sfx', args }] } });
const PEOPLE = ['shy', 'lively', 'curious', 'spinny', 'bouncy'];

export const CLIPS = [
  song('cozy', 104, 8, '《赖在太阳里》前 8 小节，强度 3 + 四人合唱'),
  song('disco', 120, 8, '《镜球转呀转》前 8 小节，强度 3 + 四人合唱'),
  song('ocean', 96, 8, '《泡泡洋流》完整一轮，强度 3 + 四人合唱'),
  song('starlight', 88, 8, '《慢慢飘起来》前 8 小节，强度 3 + 四人合唱'),
  { name: 'song-cozy-growing', about: 'cozy：强度 0→1→2→3，每 4 小节加一层，朋友逐个加入合唱', spec: { vibe: 'cozy', seconds: bars(104, 16) + 1, intensity: 0, script: [
    { beat: 14, do: 'addFriend', args: ['shy', 'f1'] }, { beat: 16, do: 'intensity', args: [1] },
    { beat: 30, do: 'addFriend', args: ['lively', 'f2'] }, { beat: 32, do: 'intensity', args: [2] },
    { beat: 46, do: 'addFriend', args: ['bouncy', 'f3'] }, { beat: 47, do: 'addFriend', args: ['curious', 'f4'] }, { beat: 48, do: 'intensity', args: [3] },
  ] } },
  { name: 'transition-all', about: '四个氛围依次切换：cozy→disco→ocean→starlight→cozy（每首 3 小节 + 1 小节过场）', spec: { vibe: 'cozy', seconds: 46, intensity: 2, choir: friends.slice(0, 2) , script: [
    { beat: 9, do: 'setVibe', args: ['disco'] }, { beat: 25, do: 'setVibe', args: ['ocean'] },
    { beat: 41, do: 'setVibe', args: ['starlight'] }, { beat: 57, do: 'setVibe', args: ['cozy'] },
  ] } },
  { name: 'loop-response', about: '一次完整回应（含故意多发的重复人声，引擎应丢弃/顺延）：居民出题(show) → 倒数 4 拍 → 4 下命中 → perfect → 交朋友 → 学会 → 新朋友独唱答句', spec: { vibe: 'cozy', seconds: 22, intensity: 1, script: [
    { beat: 3.5, do: 'sfx', args: ['approach', { voice: them }] },
    { beat: 3.6, do: 'say', args: ['shy', 'show', { seed: 'them' }] },
    { beat: 7.5, do: 'focus', args: [true] },
    ...[0, 1, 2, 3].map((i) => ({ beat: 7.6 + i * 0.01, do: 'sfx', args: ['count', { index: i, atBeat: 8 + i }] })),
    ...[0, 1, 2, 3].map((i) => ({ beat: 12 + i, do: 'sfx', args: ['hit', { index: i }] })),
    { beat: 15.2, do: 'sfx', args: ['perfect', {}] },
    { beat: 16.5, do: 'focus', args: [false] },
    { beat: 17.5, do: 'sfx', args: ['friend', { me, them }] },
    // A stray extra line from the same creature while it is singing the duet: the engine must drop it.
    { beat: 18.5, do: 'say', args: ['shy', 'happy', { seed: 'them', quantize: 'none' }] },
    { beat: 20.6, do: 'say', args: ['shy', 'cheer', { seed: 'them' }] },
    { beat: 23.6, do: 'sfx', args: ['learn', { voice: me }] },
    { beat: 24, do: 'addFriend', args: ['shy', 'them'] },
    { beat: 24.1, do: 'intensity', args: [2] },
  ] } },
  { name: 'loop-miss', about: '没对上（miss 同时又多发一条 oops，引擎应丢弃）：两下偏拍 + miss（好笑不挫败）+ 居民 oops，再连续第三次 miss 的短版', spec: { vibe: 'disco', seconds: 9, intensity: 1, script: [
    { beat: 4.3, do: 'sfx', args: ['tapOff', { index: 0 }] }, { beat: 5.4, do: 'sfx', args: ['tapOff', { index: 1 }] },
    { beat: 7, do: 'sfx', args: ['miss', { voice: them }] }, { beat: 7.1, do: 'say', args: ['shy', 'oops', { seed: 'them' }] }, { beat: 9, do: 'say', args: ['shy', 'oops', { seed: 'them' }] },
    { beat: 12, do: 'sfx', args: ['miss', { voice: them, streak: 2 }] },
  ] } },
  { name: 'sfx-hatch-sequence', about: '孵化：敲蛋 ×4（音高一级级爬向 A）→ 裂 → 啵！→ 第一声', spec: { vibe: 'cozy', seconds: 5.5, music: false, script: [
    ...[0, 1, 2, 3].map((i) => ({ t: 0.2 + i * 0.55, do: 'sfx', args: ['eggTap', { index: i }] })),
    { t: 2.5, do: 'sfx', args: ['eggCrack', {}] }, { t: 2.8, do: 'sfx', args: ['eggCrack', {}] },
    { t: 3.3, do: 'sfx', args: ['hatch', {}] }, { t: 3.5, do: 'say', args: ['curious', 'hatch', { seed: 'newborn' }] },
  ] } },
  sfx('knock', 3.2, ['knock', {}], '标题页第一次点击：敲门 → 门里“哦？” → 门开'),
  sfx('friend', 4, ['friend', { me, them }], '交上朋友：一问一答，然后第一次同时唱'),
  sfx('learn', 2.2, ['learn', { voice: me }], '学会新舞步'),
  sfx('perfect', 2.2, ['perfect', {}], '四下全中'),
  sfx('miss', 2, ['miss', { voice: them }], '没对上（好笑、上扬收尾）'),
  { name: 'sfx-spread', about: '“有 N 个人学会了你的舞”：N=1、N=3、N=12', spec: { vibe: 'cozy', seconds: 8.5, music: false, script: [
    { t: 0.1, do: 'sfx', args: ['spread', { count: 1 }] }, { t: 2, do: 'sfx', args: ['spread', { count: 3 }] }, { t: 4.5, do: 'sfx', args: ['spread', { count: 12 }] },
  ] } },
  { name: 'sfx-ui', about: '界面：click ×3、select ×3、back、jukebox、share、walk ×4', spec: { vibe: 'cozy', seconds: 7.5, music: false, script: [
    ...[0, 1, 2].map((i) => ({ t: 0.1 + i * 0.3, do: 'sfx', args: ['click', {}] })),
    ...[0, 1, 2].map((i) => ({ t: 1.2 + i * 0.45, do: 'sfx', args: ['select', {}] })),
    { t: 2.8, do: 'sfx', args: ['back', {}] }, { t: 3.4, do: 'sfx', args: ['jukebox', {}] }, { t: 4.6, do: 'sfx', args: ['share', { voice: me }] },
    ...[0, 1, 2, 3].map((i) => ({ t: 6.2 + i * 0.22, do: 'sfx', args: ['walk', {}] })),
  ] } },
  { name: 'sfx-taps-per-vibe', about: '每个氛围的倒数 4 拍 + 4 下命中（各自的招牌音色）', spec: { vibe: 'cozy', seconds: 30, music: false, script: ['cozy', 'disco', 'ocean', 'starlight'].flatMap((v, k) => [
    ...(k ? [{ t: k * 7 - 6.5, do: 'setVibe', args: [v, { bars: 0 }] }] : []),
    ...[0, 1, 2, 3].map((i) => ({ t: k * 7 + 2 + i * 0.5, do: 'sfx', args: ['count', { index: i, quantize: 'none' }] })),
    ...[0, 1, 2, 3].map((i) => ({ t: k * 7 + 4 + i * 0.5, do: 'sfx', args: ['hit', { index: i }] })),
  ]) } },
  ...['cozy', 'disco', 'ocean', 'starlight'].map((v) => ({ name: `check-sync-${v}`, about: `对拍检查（不出 WAV）：${v} 只放底鼓，比较起音和节拍时钟`, spec: { vibe: v, seconds: 12, intensity: 3, solo: ['kick'], checkKicks: true, save: false } })),
  { name: 'check-sync-transition', about: '对拍检查（不出 WAV）：cozy→disco→starlight 两次变速过场，只放底鼓', spec: { vibe: 'cozy', seconds: 24, intensity: 3, solo: ['kick'], checkKicks: true, save: false, script: [{ beat: 5, do: 'setVibe', args: ['disco'] }, { beat: 21, do: 'setVibe', args: ['starlight'] }] } },
  ...PEOPLE.map((p) => ({ name: `voice-${p}`, about: `${p}：hello → show（名片动机）→ happy → oops → cheer → hatch`, spec: { vibe: 'cozy', seconds: 13, music: false,
    script: ['hello', 'show', 'happy', 'oops', 'cheer', 'hatch'].map((mood, i) => ({ t: 0.2 + i * 2.1, do: 'say', args: [p, mood, { seed: `${p}-demo`, quantize: 'none' }] })) } })),
];
