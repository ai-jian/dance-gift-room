# 舞礼小屋 · Dance Gift Room

V2Fun 2026 3D AI Hackathon 参赛作品，主题 "One Room, Infinite Worlds"。

> 如果你最爱的东西能活过来，在一间小房间里交朋友，还把友情跳成一支舞？

你用一幅画、一张照片或几块形状做出一个小生物。它在蛋里孵化，住进一间小屋。朋友们从魔法门里来访，友情一级级升高，到顶时朋友把自己的招牌舞教给它，这支舞就是礼物。每个朋友还会留下一小块自己的世界。晚上你读它写的日记，第二天它带着学到的舞参加派对。整个体验约 3 分钟。设计文档见 [design/game-brief.md](design/game-brief.md)。

（仓库根目录的 `README.md` 是 Claude Code Game Studios 框架自带的说明，本文件才是这个游戏的说明。）

## 运行

需要 Node 22.12 以上（开发时用的是 Node 24）。

```bash
npm install
```

```bash
npm run dev
```

打开 http://127.0.0.1:5180 ，点"开始"。建议用桌面版 Chrome，窗口 1280×720 以上。

其他命令：`npm test`（21 个规则单元测试），`npm run build`（产物在 `dist/`），`bash tools/shots.sh`（开发服务器运行时，把每个阶段的截图存到 `production/qa/evidence/playable/`）。

### 怎么玩

1. **创造**：画一画 / 拍张照 / 拼形状，三选一，起个名字。赶时间可以点"帮我画一个"。
2. **AI 卡片**：AI 说它是什么、什么性格，并建议它怎么跳（四种身体）。可以改。
3. **孵化**：敲敲蛋。左边的清单是 V2Fun 正在做的事。
4. **早上**：选一样东西让它带上。这决定谁最喜欢它。
5. **白天**：旁观。右上角是友情阶梯：打招呼 → 模仿你 → 演示招牌舞 → 教你跳。右上角"快进"可以 3 倍速。
6. **晚上**：读日记。如果有人教了舞，决定学不学：栏位只有 2 格，学一支就要放下一支。
7. **派对**：选一支舞上台，四位观众按口味打分，然后所有人合跳。
8. **安可**：用一句话导演它即兴；也可以上传一段跳舞视频。

左下角的 **V2Fun** 小标签会显示每一次接口调用，点开可以看明细。

### 脚本化运行（检查和截图用）

`?auto=1` 用默认选择自动玩；`stop=<阶段>` 停在某一步（title, create, card, hatch, born, morning, visit1..3, diary, learn, party, score, together, end, encore）；`warp=1` 不等动画直接算到那一步；`speed=<n>` 倍速；`method=draw|shapes`、`body=limb|rigged|quad|morph`、`item=flower|record|yarn|gem`、`learn=0`、`dance=<id>`、`direct=<一句话>` 覆盖默认选择。

## V2Fun：哪些是模拟，哪些已接通

**现在全部是模拟（替身）。** 参赛额度还没到账，真实接口一次都没有调用过。游戏只通过 `src/v2fun/index.js` 的 8 个方法使用 V2Fun；每个方法都有两份实现：`mock.js`（本地替身）和 `real.js`（按官方文档写的真实调用，**未经实测**）。换成真实调用不需要改游戏逻辑。

| 游戏里的用途 | 方法 | V2Fun 接口 | 现在的替身 | 真实调用 |
|---|---|---|---|---|
| AI 看图：它是什么、怎么跳 | `captionImage` | `POST /images/captions` | 按轮廓的形状（圆、扁、细、方）猜 | 已写，未测 |
| 把画稿整理成贴纸 / 照片抠图 | `editImage` | `POST /images/edits` | 原图返回 | 已写，未测；结果图还没有接回贴图 |
| 派对明信片 | `generateImage` | `POST /images/generations` | 用最后一张游戏截图拼一张明信片 | 已写，未测 |
| 把图变成 3D 身体 | `imageTo3D` | `POST /3d_models/meshes`（+ `/3d_models/conversions` 转 GLB） | 不返回模型，游戏把图"吹"成鼓鼓的立体贴纸 | 已写，未测；GLB 加载器 `src/creatures/glbObject.js` 未测 |
| 给有手脚的生物套动作 | `animateModel` | `POST /motions/animations` | 不做事，用通用骨骼 + 本体颜色的四肢 | 已写，未测；结果还没有接进播放 |
| 上传跳舞视频变成舞步 | `detectMotion` | `POST /videos/motion_detections` | 返回一段本地 CMU 动捕 | 已写，未测 |
| 第一支舞 / 导演模式搜动作 | `searchMotions` | `POST /motions/retrievals` | 在 6 支本地舞蹈的关键词里匹配 | 已写，未测 |
| 给日记挑结尾那句话 | `rankTexts` | `POST /texts/rankings` | 按字面重合度排序 | 已写，未测 |

### 额度到账后怎么接通

1. 在项目根目录自己创建 `.env.local`（已在 `.gitignore` 里，不会被提交），写两行：

   ```
   V2FUN_API_KEY=你的key
   V2FUN_MODE=real
   ```

2. 重启 `npm run dev`。左下角标签会从"替身模式"变成"已接通"。

密钥只在开发服务器里使用：浏览器请求 `/api/v2fun/*`，由 `vite.config.js` 里的代理加上 `Authorization` 头再转发，密钥不会进入前端代码。任何一次真实调用失败都会自动退回替身，并在标签里标成"失败→替身"，所以演示不会中断。

### 接通时预计要处理的问题（都还没验证）

- **结果文件的下载地址**：文档说结果是相对路径，但没有说从哪个主机下载。代理默认拼在 API 基础地址后面；不对的话在 `.env.local` 里设 `V2FUN_ASSET_BASE`。
- **`t_pose_model`（已绑骨模型）在返回里的位置和触发条件**：文档没写清。`real.js` 里标了 `UNVERIFIED`。
- **动作库和视频动捕返回的 BVH 骨骼命名**：游戏的骨骼用 CMU 命名（Hips、LeftUpLeg……）。如果 V2Fun 的命名不同，`DanceLibrary.loadExternal` 会拒绝并退回本地舞蹈，需要加一张名字映射表。
- **调用耗时**：图生 3D 可能要一两分钟，孵化动画会一直等它；必要时要给孵化加更多内容或后台预生成。
- 静态部署（没有开发服务器）时没有代理，只能跑替身模式。正式上线需要一个同样功能的小后端。

## 素材出处

| 素材 | 出处 | 授权 |
|---|---|---|
| `assets/mocap/*.bvh`（6 段舞蹈：18_15 小鸡舞、55_01、55_02 兰巴达、55_12 跳舞的熊、55_27 跳舞的蚂蚁、60_01 萨尔萨） | CMU Graphics Lab Motion Capture Database（mocap.cs.cmu.edu），BVH 版来自 GitHub 镜像 una-dinosauria/cmu-mocap | 可免费使用并放进作品，不能直接转卖数据本身 |
| 房间、朋友、道具、世界碎片、蛋、彩纸 | 代码生成（three.js 几何体） | 无第三方素材 |
| 音乐和音效 | Web Audio 实时合成 | 无第三方素材 |
| 字体 | 系统字体（macOS 的楷体、苹方；其他系统回退到宋体、雅黑） | 不随包分发 |
| three.js 0.187、Vite 8、Vitest 4 | npm | MIT |

这 6 段 CMU 动捕是 V2Fun 动捕的**替身**。朋友的"招牌舞"将来应当是 V2Fun 视频动捕或动作库里的动作。

## 代码结构

| 路径 | 作用 |
|---|---|
| `src/main.js` | 启动、帧循环、脚本化运行的钩子（`window.game`） |
| `src/game/flow.js` | 整个体验的脚本：标题 → 创造 → 孵化 → 一天 → 日记 → 派对 → 安可 |
| `src/game/rules.js` | 纯规则：性格、身体类型、友情、栏位、比赛打分、导演拼舞（有单元测试） |
| `src/game/diary.js` | 按当天发生的事写日记 |
| `src/config/game.json` | 所有可调数值、朋友、舞蹈、道具、世界 |
| `src/v2fun/` | V2Fun 适配层：`index.js` 接口与日志，`mock.js` 替身，`real.js` 真实调用 |
| `src/creatures/` | `creature.js` 生物；`limbBody.js` 长手脚的身体；`morphBody.js` 软体身体；`puffy.js` 把图吹成立体；`friends.js` 朋友、道具、蛋 |
| `src/motion/` | BVH 读取与整理、拼接、舞蹈特征、舞蹈库 |
| `src/engine/` | 舞台与相机、卡通着色、房间、世界碎片、彩纸、音乐 |
| `src/ui/` | 创造界面、HUD、样式 |
| `tests/unit/rules.test.js` | 规则单元测试 |

身体、动捕、拼接、卡通着色这些模块是从 `prototypes/dance-body-demo/` 的验证结果整理过来的；原型目录保持不动。

## 已知限制

- 只有一天加一场派对，没有存档，没有联网；朋友是预制的。
- "用自己的手脚"和"后腿站起来"两种身体现在和"长出小手小脚"用的是同一套骨骼，只是四肢换成本体的颜色。真正的区别要等 V2Fun 的绑骨模型。
- 照片不抠图，只裁成一块圆角的软贴纸。
- 舞蹈动作没有和音乐节拍对齐，只有身体的节拍脉冲卡在拍子上。
- 界面文字直接写在代码里（只有中文），没有接本地化；没有手柄支持。
- 只在 macOS 的 Chrome 上检查过，没有在手机上检查过。
