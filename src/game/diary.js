/**
 * Writes the creature's diary for the day, in its own voice, from what
 * actually happened. Pure: takes the day's record, returns text.
 *
 * Implements design/game-brief.md, Features: "晚上的日记页（生物口吻）".
 */

const VOICE = {
  lively: { open: '今天！！我出生了！！', tap: (n) => `出生前有人敲了我的蛋 ${n} 下，我在里面都数着呢。`, noTap: '蛋壳一裂开我就跳出来了，一秒都不想等。', end: '明天还要跳。后天也要。' },
  shy: { open: '今天……我出生了。', tap: (n) => `出生前有人轻轻敲了 ${n} 下蛋壳。我知道外面有人在等我，就不那么怕了。`, noTap: '我在蛋里多待了一小会儿才出来。', end: '有朋友的感觉，原来是这样的。' },
  curious: { open: '今天我出生了。第一件事：地板是木头的。', tap: (n) => `出生前有人敲了 ${n} 下蛋壳，我想知道那是谁，所以出来看看。`, noTap: '蛋壳外面比我想的亮。', end: '明天要弄清楚门后面到底有几个世界。' },
};

/**
 * @param {object} day
 * @param {string} day.name Creature name.
 * @param {'lively'|'shy'|'curious'} day.personality
 * @param {number} day.taps How many times the egg was tapped.
 * @param {string} day.itemName What it carried.
 * @param {{name: string, from: string, level: number, reaction: string, danceName: string, world: string}[]} day.visits
 * @returns {{title: string, paragraphs: string[], closings: string[]}} `closings` are candidate last
 *   lines; the caller picks one (text ranking).
 */
export function writeDiary(day) {
  const v = VOICE[day.personality] ?? VOICE.lively;
  const p = [];
  p.push(`${v.open}${day.taps > 0 ? v.tap(day.taps) : v.noTap}`);
  p.push(`早上我带上了${day.itemName}。结果根本没出门——朋友们自己从门里掉出来了。`);
  for (const f of day.visits) {
    const liked = f.reaction === 'love' ? `一看到${day.itemName}眼睛都亮了，` : f.reaction === 'like' ? `多看了两眼我的${day.itemName}，` : '';
    if (f.level >= 4) p.push(`${f.name}从${f.from}来，${liked}我们一下就熟了。最后${f.name}把自己的招牌舞《${f.danceName}》教给了我。这是礼物，${f.name}说。`);
    else if (f.level === 3) p.push(`${f.name}从${f.from}来，${liked}给我跳了《${f.danceName}》。我看呆了。还没到教我的程度，下次吧。`);
    else if (f.level === 2) p.push(`${f.name}从${f.from}来，${liked}学我跳舞的样子，学得一点也不像，我们都笑了。`);
    else p.push(`${f.name}从${f.from}来，跟我打了个招呼就走了。下次我想带点${f.name}喜欢的东西。`);
  }
  if (day.visits.length) p.push(`他们每个人都在我的房间里留下了一小块自己的世界：${day.visits.map((f) => f.world).join('、')}。我的房间还是一间，可是变大了。`);
  const taught = day.visits.filter((f) => f.level >= 4);
  const closings = [
    v.end,
    taught.length ? `《${taught[0].danceName}》我还跳不好，可是每跳一下就想起${taught[0].name}。` : '今天没学到新舞，可是我有朋友了。',
    '明天有派对。我要把今天学到的都跳出来。',
  ];
  return { title: `${day.name}的日记 · 第 1 天`, paragraphs: p, closings };
}
