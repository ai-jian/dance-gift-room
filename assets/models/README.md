# assets/models — 模型来源

每个文件都是 **V2Fun 网页版文生 3D**（https://v2fun.ai ，Workspace → Model → Text，模型档位 Pro，8K 与 PBR 关闭）生成后，
用 `tools/blender/optimize_glb.py`（无界面 Blender 4.5）减面、重烘底色贴图、归一化得到的。
生成时 License 选的是 **CC BY 4.0**（V2Fun 的 Private 档需要订阅）。生成日期 2026-12-10。

| 文件 | 用途 | 来源 | 三角面 | 贴图 | 大小 | 处理 |
|---|---|---|---|---|---|---|
| `sofa.glb` | 道具：会弹人的沙发 | V2Fun 生成 | 6 000 | 512 JPEG | 278 KB | 减面（原 50 万面 / 19.4 MB） |
| `jukebox.glb` | 道具：点唱机（变身的起点） | V2Fun 生成 | 6 000 | 512 JPEG | 311 KB | 减面；`--crop-below 0.27` 裁掉生成时自带的小桌子 |
| `lamp.glb` | 道具：害羞的落地灯 | V2Fun 生成 | 5 000 | 512 JPEG | 241 KB | 减面（原 17.1 MB） |
| `plant.glb` | 道具：爱开花的盆栽 | V2Fun 生成 | 7 000 | 512 JPEG | 416 KB | 减面（原 17.5 MB） |
| `mug.glb` | 居民身体：马克杯（`parts.model: "mug"`） | V2Fun 生成 | 4 000 | 512 JPEG | 178 KB | 减面（原 18.0 MB）；**尚未接入游戏**，见下 |
| `carton.glb` | 居民身体：牛奶盒（`parts.model: "carton"`） | V2Fun 生成 | 3 000 | 512 JPEG | 135 KB | 减面（原 17.2 MB）；**尚未接入游戏**，见下 |

规格：+Y 朝上、正面朝 +Z、底面 y=0、高度 1.0；只有 POSITION / NORMAL / TEXCOORD_0；法线连续（描边需要）；无 Draco。
预览图：`production/qa/evidence/art/models/<名字>-preview.png`。

## 提示词（原文）

- **sofa**：A plump cute cartoon two-seat sofa, overstuffed marshmallow-soft cushions, mustard yellow fabric with coral piping, two round throw pillows, short stubby wooden legs, chunky toy-like proportions, stylized hand-painted flat colors, soft simple forms, single object, full view
- **jukebox**：A cute chubby cartoon jukebox toy, rounded arch top, coral red body with cream front panel, golden trim, one big round speaker in the middle, two small round buttons, stylized hand-painted flat colors, soft simple shapes, single object, full view
- **lamp**：A cute chubby cartoon floor lamp, big round mushroom-shaped cream fabric lampshade with coral trim, thick slightly curved wooden pole, round wooden base, toy-like proportions, stylized hand-painted flat colors, soft simple shapes, isolated single object, no table, no platform, no floor
- **plant**：A cute chubby cartoon potted houseplant, round terracotta pot with a cream stripe, big bouncy rounded green leaves like a monstera or rubber plant, a few small pink flower buds, toy-like proportions, stylized hand-painted flat colors, soft simple shapes, isolated single object, no table, no platform, no floor
- **mug**：A cute chubby cartoon ceramic coffee mug, cream white with one thick orange stripe around the lower part, one big round handle on the side, a little brown cocoa with a white swirl inside, toy-like proportions, stylized hand-painted flat colors, soft simple shapes, no face, isolated single object, no table, no platform, no floor, no saucer
- **carton**：A cute chubby cartoon milk carton, gable-top paper carton, white with a wide sky-blue band around the middle and a small blue cap, slightly rounded soft edges, toy-like proportions, stylized hand-painted flat colors, soft simple shapes, no face, no text, isolated single object, no table, no platform, no floor

## 重新生成 / 新增一个模型

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/optimize_glb.py -- <原始.glb> assets/models/<id>.glb --tris 6000
```

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/render_preview.py -- assets/models/<id>.glb production/qa/evidence/art/models/<id>-preview.png
```

道具模型放进来后 `src/art/props.js` 会按 `PROP_DEFS[id].model` 自动加载（加载前显示代码拼的替身）。
居民模型用 `loadModel(name, height)`（`src/art/models.js`）取，返回值和 `creatures/glbObject.js` 的一样。

原始的 17–20 MB 文件没有放进仓库（太大）；需要时在 V2Fun 的 Asset Library 里重新下载。

## 洗衣房物件（2026-12-12，V2Fun API 生成）

洗衣房版本里的机器和家具也用 V2Fun 生成：先用 V2Fun **文生图**（`POST /images/generations`）出一张概念图，
再用 V2Fun **图生 3D**（`POST /3d_models/meshes`，模型档位 pro，带贴图）做成 GLB，最后同样用
`tools/blender/optimize_glb.py` 减面。调用走开发服务器的 `/api/v2fun` 代理（密钥只在服务器端）。
生成脚本：每个物件 文生图 → 图生 3D → 下载 GLB；任务号记在下表。

| 文件 | 用途 | 文生图任务 | 图生 3D 任务 |
|---|---|---|---|
