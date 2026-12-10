# V2Fun 模型队列与资产规格

> 状态：2026-12-10。V2Fun 网页版（已登录、点数充足）可直接生成，所以这份文件主要是**记录**和**后续可选项**，不是等人来做的欠账。
> 规格标准：`design/art/art-bible.md` 第 5、8 节。来源与提示词原文：`assets/models/README.md`。
> 说明：`/asset-spec` 技能默认把规格写到 `design/assets/`，那不在美术会话的文件范围内，所以规格合并写在这里。

## 统一规格

- 单个物体、无台子无地面；圆胖、玩具比例；平涂手绘色；不要小字和细花纹。
- 居民身体：不要脸、手、脚（游戏自己画）。
- V2Fun 设置：Text → Model，Pro 档，8K Ultra-HD 关、PBR Maps 关，License CC BY 4.0，每个 40 点，约 3 分钟。
- 下载 GLB → `tools/blender/optimize_glb.py`（道具 ≤ 7 000 面，居民 ≤ 5 000 面，512 px JPEG，≤ 450 KB）→ `assets/models/<id>.glb` → 预览图 → 在 `assets/models/README.md` 登记。
- 提示词固定后缀：`toy-like proportions, stylized hand-painted flat colors, soft simple shapes, isolated single object, no table, no platform, no floor`

## 已完成

| id | 类别 | 游戏里的角色 | 状态 |
|---|---|---|---|
| `sofa` | 道具 | 点它 → 压扁再弹起，把旁边的居民弹上天 | ✅ 已接入 `src/art` |
| `jukebox` | 道具 | 换歌入口；变身波从它扩散；每两拍吐一个音符 | ✅ 已接入（裁掉了自带的小桌子） |
| `lamp` | 道具 | 点它 → 害羞扭头、变粉、灯光变暗，1.3 秒后探头冒爱心 | ✅ 已接入 |
| `plant` | 道具 | 点它 → 抖一抖开一朵花；cozy 时小雨云会来浇它 | ✅ 已接入 |
| `mug` | 居民身体 | `natives.json` 里 `parts.model: "mug"` 的居民 | ✅ 模型已入库；⏳ 等玩法会话把 `buildObject('mug')` 换成 `loadModel('mug')` |
| `carton` | 居民身体 | `parts.model: "carton"` 的居民 | ✅ 模型已入库；⏳ 同上（V2Fun 给的是纯白盒子，蓝腰带很淡——想要更明显可重生成） |

## 待生成（可选，按优先级）

| id | 类别 | 用在哪 | 提示词（接固定后缀） |
|---|---|---|---|
| `dango` | 居民身体 | `parts.model: "dango"`（颜色由 `parts.color` 染，所以要白色） | A cute chubby cartoon dango rice dumpling, one perfectly smooth squishy white ball slightly flattened at the bottom, matte mochi surface, no face, no stick |
| `chest` | 氛围道具（ocean） | 海底时出现在地板上，点它开盖冒泡 | A cute chubby cartoon treasure chest, rounded lid slightly open, warm brown wood with thick golden bands and a big round lock, a few pearls peeking out |
| `rocket` | 氛围道具（starlight） | 失重时在屋里慢慢打转 | A cute chubby cartoon toy rocket, fat rounded body, cream white with coral red nose cone and three stubby fins, one big round porthole window |
| `gramophone` | 备选点唱机 | 如果想换点唱机造型 | A cute chubby cartoon gramophone, big flower-shaped brass horn, small wooden box base with a round record on top |

氛围道具（`chest` `rocket`）入库后还需要在 `src/art/setpieces.js` 加一个场景件来摆放它；目前这两个氛围的场景件是代码拼的（水母、鱼群、海草、行星、流星）。

## 代码自制（不走 V2Fun，也不是 Blender 文件）

房间外壳、窗框、世界碎片（撕纸边、胶带、窗里的剪纸世界）、镜球、水母、鱼、海草、行星、小雨云、身份标记、粒子——都在 `src/art/` 里用 three.js 几何体和着色器现拼，不占下载体积。
