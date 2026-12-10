# 美术接口补充 2（审核"之后再改"里的六项，2026-12-10）

给玩法会话接线用。全部从 `src/art/index.js` 导出，或挂在 `createRoomArt()` 返回的 `room` 上。
上一份：`art-interface-cd1.md`（标题机位、轮播、focus / celebrate、来源标记）。
演示页可以单独看每一项：`/src/art/demo.html?still=1&run=…`，脚本写法见 `src/art/demo.js` 底部和 `src/art/shots.sh`。

## 1 入住时镜头扫向世界碎片

```js
// flow.js，入住那一段（现在是 stage.setShot('wide') 后直接 addResident）
const at = me.group.position;
const piece = G.room.addResident(row, { fanfare: true, delaySec: 0.9, from: [at.x, 1.0, at.z] });
const shot = piece && G.room.fragmentShot(row.id, stage.camera.aspect);
if (shot) {
  stage.shotTo(shot, shot.sec);                    // 0.9 秒扫过去，和碎片落下同时到
  await sched.wait(shot.sec + shot.holdSec);       // 停 1.7 秒看清
  stage.shotTo(ENTER_SHOT, shot.backSec);          // 1.3 秒回到 wide（或 stage.setShot('wide')）
}
```

- `delaySec`：碎片晚这么多秒才"啪"地贴上；`from`：这段时间里一颗身份色的彗星从这个点飞到墙上（不给就只延迟）。
- `addResident` / `fragmentOf(id)` 的返回值多了 `rotY`（左墙的窗是 π/2）。
- `fragmentShot(piece, aspect)` 也可以直接从 `index.js` 引入；窄屏会自动站远。时间参数在 `FRAGMENT_SHOT`。
- `react` 事件 `fragment-in` 现在在碎片真正贴上时才发（适合配"啪"的音效）。
- 截图：`movein-1-comet.png`、`movein-2-landed.png`、`movein-floor / -window / -ceiling.png`、`movein-portrait.png`。

## 2 道具和生物互动

已经自动生效（不用改）：
- `room.focus(x, z)` 时落地灯转头、探身看向两只生物，灯光变亮；盆栽也侧一点。`unfocus()` 复位。
- `room.celebrate()` 时盆栽开一朵花、落地灯点头。
- `room.setParty(true)` 时沙发每拍弹、落地灯和盆栽每拍摇。

需要各加一行：
- **路过有反应**：`main.js` 每帧循环生物的地方加 `room.setCrowd(creatures.map((c) => c.group.position))`。生物走到沙发前，沙发下陷、离开时回弹；走近盆栽叶子抖一下；走近点唱机蹦几个音符；走近落地灯它转头看一眼。同一件道具 3.5 秒内只反应一次。每次反应发 `react` 事件 `{id, kind: 'notice'}`。
- **迎新**：孵化出来那一刻 `room.greet(x, z, { color: S.myColor })`。生物脚边冒星星，四件道具按远近依次跳一下打招呼，盆栽开一朵花，落地灯和盆栽看过去。发 `react` 事件 `{id: 'room', kind: 'greet'}`。
- 参数在 `PROP_DEFS`（`reach` / `watchBend` / `watchTurn`）和 `NOTICE`。
- 截图：`props-watch.png`、`props-greet.png`、`props-crowd.png`。

## 3 四个氛围小图标

- 文件：`assets/textures/vibes/vibe-{cozy,disco,ocean,starlight}.svg`（阳光下的马克杯 / 镜面球 / 水母 / 带环行星；贴纸风，透明底，不带文字，各约 1.5 KB）。
- `vibeSwatch(id).chip`：现成的 CSS `background`（图标居中 + 该氛围两色渐变），不含引号，可以直接放进 `style="background:…"`。
- `vibeSwatch(id).icon` / `vibeIcon(id)`：图标 URL，给 `<img>` 用。
- 要改的地方：
  - `flow.js:969`：`swatch: vibeSwatch(v.id)?.chip`（去掉 `config.jukeboxSwatch[v.id] ??`；cozy 现在是暖黄底，不再发白，`game.json` 的 `jukeboxSwatch` 可以删）。
  - `style.css:255` `.swatch-chip` 建议 `height: 64px`（46px 也能看清，见截图上下两排）。
- 渐变颜色在 `vibes.json` 每个氛围的 `art.chip`。
- 截图：`sheet-icons-fonts.png`。

## 4 Perfect 的庆祝画面

```js
// flow.js:836 附近，跟拍全中时（和 sfx 'perfect' 同一处）；x、z 是两只生物的中点
G.room.perfect(midX, midZ, { text: t('rhythm.perfect'), colors: [S.myColor, colorOf(row)] });
```

- 金色纸带横幅在两只生物头顶展开（画在画面上，不会出屏，窄屏自动缩小），金色星星从中间炸开，天花板落两种身份色的纸屑，家具一起跳。约 2.5 秒后自己收起（`sec` 可改）。
- `text` 由字符串表给（需要新加一个键，例如 `rhythm.perfect`：EN `Perfect!`，ZH `完美合拍！`）；字太长会自动缩小。不给 `text` 时横幅上是三颗星。
- 横幅会进 `stage.capture()` 的截图。发 `react` 事件 `{id: 'room', kind: 'perfect'}`。
- 截图：`perfect-ribbon.png`（英文 16:9）、`perfect-ribbon-zh-portrait.png`（中文 3:4）。

## 5 蛋壳

`buildEgg` 换成美术这一份，调用方式兼容旧的：

```js
// flow.js:24  import { buildEgg } from '../art/index.js';   （原来是 '../creatures/egg.js'）
const egg = buildEgg(config.render, { picture: made.picture, color: S.myColor });   // flow.js:406
// eggTick 不用改：egg.update(sched.time, excitement)
const onTap = () => { …; egg.tap(); };            // 点一下抖一下，裂纹多一点点
// 每完成一步（flow.js:444 excitement = (i + 1) / steps.length 之后）
egg.crack(excitement);                             // 裂纹在约 1 秒内长到这个程度，只增不减
// 孵化（flow.js:449-452，替换掉立刻 remove 的写法）
music.sfx.play('eggCrack');
await sched.wait(egg.hatch());                     // 0.9 秒：蛋盖飞走、碎片四散、蛋杯缩进地板；期间继续 eggTick
G.ticks.delete(eggTick); stage.scene.remove(egg.group); egg.dispose();
```

- `picture`：玩家的原画（canvas、图片或 URL 都行），作为一张贴纸贴在蛋正面，用玩家身份色的胶带粘住。不给就是素蛋。之后拿到整理过的图也可以 `egg.setPicture(img)` 换。
- 裂纹先是一圈锯齿（就是最后裂开的那条线），从正面绕到背面，再长出分叉；向下的分叉避开原画。
- 想让新生物从蛋杯里冒出来：可以在 `egg.hatch()` 后约 0.2 秒就 `spawn(me)`，不必等 0.9 秒。
- 参数在 `EGG`（`src/art/egg.js`）。`creatures/egg.js` 之后可以删。
- 截图：`egg-1-clean.png`、`egg-2-cracking.png`、`egg-3-cracked.png`、`egg-4-hatch.png`。

## 6 中文标题字体（圆体）

`src/ui/style.css:11-12` 换成（同一份在 `src/art/type.js` 的 `FONT_ROUND` / `FONT_UI` / `FONT_CSS`）：

```css
--hand: "Nunito", "Arial Rounded MT Bold", ui-rounded, "Yuanti SC", "STYuanti", "YouYuan", "Hiragino Maru Gothic ProN", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
--ui: "Nunito", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
```

- 英文取 Arial Rounded MT Bold（macOS）/ 系统圆体；中文取圆体-简（macOS、iOS）/ 幼圆（Windows）；都没有时回落到系统黑体，不会再出现楷体或宋体。
- 英文界面保留 `style.css` 里 `:root:lang(en)` 的手写体覆盖（Chalkboard SE 等），不用统一成 Nunito；Perfect 横幅会读页面的 `--hand`，和界面的字一致。
- Nunito 没有随包带（没有下载字体文件）；页面如果以后加载了它，英文会自动用它。
- 圆体-简只有细、常规、粗三档：`.title-card h1` 用 `font-weight: 700` 即可（现在就是）。
- 截图：`sheet-icons-fonts.png` 下半部分（上面三行是新字体栈，最下面灰色一行是原来的楷体）。

## 没验证的

- 玩法会话已全部接线（截图在 `production/qa/evidence/reviews/cd3/art-wiring/`）：蛋壳、Perfect 横幅、点唱机图标、圆体字体在真实流程截图里正常。入住镜头和彗星在自动脚本里被跳过，没有真实流程的截图；迎新和路过反应没有单独的截图。
- 没有在 Windows 上看过幼圆的实际效果。
- 实时帧率没有测；蛋壳贴图是 1024×512，裂纹每长一级重画一次（最多 16 次）。

## Technical Director 第 1 轮（2026-12-10）

- **P-05 贴图释放（已做）**：`src/art/kit.js` 的 `disposeDeep(root)` 释放几何体、材质，以及材质的 `map` / `alphaMap` 和着色器 uniform 里的贴图；标了 `userData.shared` 的贴图（来源徽章的缓存）和色阶贴图不动。`room.removeResident` 和 `room.dispose` 改用它；`room.dispose` 另外清掉徽章缓存。取下来源徽章后调 `badge.userData.dispose()`。实测见 `production/qa/evidence/art/leak-check.txt`：加减居民和徽章 12 轮，贴图 28 → 28、几何体 290 → 290；整个房间销毁后贴图 28 → 19。`engine/toon.js` 的 `disposeTree` 没有改（不在美术范围内）。
- **P-02 画面确认**：像素比 1.0 和 0.85 的四个氛围截图在 `production/qa/evidence/art/pr100-*.png`、`pr085-*.png`（演示页 `?pr=0.85`）。静态画面美术认可：0.85 时略软，描边、地面星星、焦散都还清楚。闪烁要看动态，截图判断不了，自适应分辨率接好后需要在真机上看。
- **地面着色**：四个氛围各自的特效（光斑、舞池格、焦散、星空）本来就按开关跳过；这次只把变身波的亮边和拖尾也加了开关（平时不再计算）。没有实测帧率变化，预计很小。

## Technical Director 第 2 轮：N-01 加载时点唱机变成橙色高柱（2026-12-10）

- **原因**：不是占位体尺寸不对，是弹簧被倒着积分。页面第一帧 `requestAnimationFrame` 给的时间可能早于之前读的 `performance.now()`（在演示页量到 −0.2 秒），`dt` 为负；四件道具里只有点唱机在第一拍被"踢"过，它的压扁弹簧于是飞出去，变成细高柱，加载期间帧很少，所以要好几秒才恢复。
- **美术侧的修法**（`src/art/kit.js`、`props.js`、`index.js`）：`Spring.step` 遇到非正数或 NaN 的 `dt` 不动；`room.update` 把 `dt` 夹在 0 到 0.1；道具的每根弹簧都有上下限（`PROP_LIMITS`，压扁 0.5–1.45），无论怎么踢都不会再拉成柱子。
- 顺手修了点唱机占位体本身的形状：圆顶原来转错了方向（一个竖着的半圆柱），现在是和最终模型同高同宽的圆顶柜子。截图 `production/qa/evidence/art/standins.png`（演示页 `?standins=1` 可以只看占位体）。
- **验证**：回归测试先看它失败（负 `dt` 后弹簧变成 NaN），修后通过；演示页实时加载 6 次，点唱机都正常。修之前 6 次里出现过 1 次高柱，所以这 6 次不算证明，靠的是上下限和测试。没有在 10 Mbps 限速的真实游戏里复测。
- **不在美术范围、请玩法会话改**：`src/main.js` 的 `frame()` 里 `const dt = Math.min(0.05, (now - last) / 1000)` 没有下限，负的 `dt` 也会传给 `sched`、生物和节拍。建议改成 `Math.max(0, Math.min(0.05, …))`。
