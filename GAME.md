# 舞礼小屋 · Dance Gift Room

V2Fun 2026 3D AI Hackathon 参赛作品，主题 "One Room, Infinite Worlds"。

> 如果你最爱的东西能活过来，在一间小房间里交朋友，还把友情跳成一支舞？

所有玩家住在**同一间房间**里。你推门进去，看到一屋子小生物跟着同一个节拍、各跳各的舞——每一个都是某个人做的。你用一幅画、一张照片或几块形状做出自己的小生物，给它一支招牌舞，走进去。点一个居民，它跳主人给它的招牌舞；你挑一支合它口味的舞步、跟着拍子回应，对上了就成了朋友，还学会它的舞。交到 3 个朋友后可以换歌：每首歌把房间变成另一个世界，朋友们围过来合跳，录一段 10 秒视频叫朋友来。下次回来，会看到"有 N 位居民学会了你的舞"。整个体验约 3 分钟。设计文档见 [design/game-brief.md](design/game-brief.md)。

（仓库根目录的 `README.md` 是 Claude Code Game Studios 框架自带的说明，本文件才是这个游戏的说明。）

## 运行

需要 Node 22.12 以上（开发时用的是 Node 24）。

```bash
npm install
```

```bash
npm run dev
```

打开 http://127.0.0.1:5180 ，点"加入他们"。建议用桌面版 Chrome，窗口 1280×720 以上。

其他命令：`npm test`（规则、共享房间适配层、语言与字符串表的单元测试），`npm run build`（产物在 `dist/`），`bash tools/shots.sh`（开发服务器运行时，把每个阶段的截图存到 `production/qa/evidence/shared-room/`）。

### 怎么玩

1. **进门**：房间里已经有一屋子居民在跳舞。点"加入他们"。
2. **创造**：画一画 / 拍张照 / 拼形状，三选一，起个名字。拼形状时给每一块指定"身体 / 头 / 手 / 脚"，它们会各自挂到骨头上。
3. **AI 卡片与孵化**：AI 说它是什么性格、建议怎么跳；敲敲蛋。
4. **招牌舞**：默认用一句话描述（V2Fun 动作搜索）/ 录一段自己跳舞的视频（V2Fun 动捕）/ 赶时间可以先借一支。不管哪种来源，这支舞都记在你名下：有自己的名字（你描述的原话，或「名字's 舞名」，可以改），并按你生物的性格跳得快慢、幅度不同（`config.danceStyles`）。
   - **一支舞属于最早拥有它的那个生物。** 学舞记录里写着这支舞是谁的（`move` 字段存成 `动作id~主人id`）；正在跳别人的舞的居民，头顶挂主人的标记、脚下写「♪ 主人名」。「今日最热」和「你的舞被几位居民学会」按主人统计，转了几手都算。
5. **交朋友**：点一个居民。它先跳自己的招牌舞，并说出口味（害羞的喜欢小动作，活泼的喜欢大动作，好奇的喜欢手举高，爱转圈的喜欢会转圈的，蹦蹦跳跳的喜欢蹦跳）。口味在选舞时就判：不合口味的舞步在卡片上是灰的，写着它想要什么，进不了跟拍。卡片上永远有一项「描述一支新舞（V2Fun）」：用一句话现搜一支合它口味的舞，当场学会，所以不会卡住。然后跟拍：4 拍预备 + 4 拍点击（空格也行），小箭头滑到大圆点时点；踩中 2 拍就算成；可以重来一次。成功 = 交朋友 + 学会它**最近学到的那支舞**（没有就学它自己的），所以一支舞能一个传一个。4 拍全中，它也会学走你的招牌舞。
   - **涟漪**：入住后约 14 秒，一位口味合你的原住民会自己走过来学你的舞；再过约 15 秒，另一位向它学（`config.ripple`）。提示里写明它们是「居民」。
6. **换歌**：交到 2 个朋友后（`config.goal.jukeboxFriends`），右下角的点唱机亮起，可以先换歌看房间变身；交满 3 个朋友后再点一首，朋友们围过来、全屋在小节线上同时起跳（合跳），之后出现舞卡（你的舞、谁学会了、从谁那里学的）。标题页用美术给的远景机位，房间每 6 秒自己换一种氛围，点 Jump in 镜头推进屋。四个氛围按 `src/config/vibes.json`：Cozy Afternoon / Disco Night / Deep Sea Party / Zero-G Starlight。第一次换歌时朋友们围过来合跳。房间视觉来自美术模块 `src/art/`（`createRoomArt`）：换歌时房间从点唱机开始变身，星空氛围里居民会飘起来；点沙发、台灯、盆栽、点唱机和墙上的世界碎片都有反应（点唱机亮起后点它也能换歌）。音乐、音效和生物的嗓音来自音频模块 `src/audio/`（`createMusic`）：换歌在下一小节线过场、再下一小节落地，房间在过场那一小节屏息、落地时变身；跟拍时主旋律让位，你的 4 下就是旋律；每交一个朋友，它的嗓音会加入歌里。
7. **分享**：录 10 秒群舞视频（下载 webm），或复制邀请链接。

左上角显示：共享房间状态（已连接 / 本地模式）、今天被学最多的舞、你的舞被几位居民学会。头顶有小球的居民正在跳你的舞。左下角的 **V2Fun** 标签显示每一次接口调用。

### 脚本化运行（检查和截图用）

`?auto=1` 用默认选择自动玩（自动模式用内存里的房间，不写 localStorage）；`stop=<阶段>` 停在某一步（title, create, card, hatch, born, signature, joined, meet1..3, answer1..3, rhythm1..3, friend1..3, describe1..3, described1..3, ripple1, ripple2, jukebox, vibe, jukebox2, together, share）；`warp=1` 不等动画直接算到那一步；`speed=<n>` 倍速；`method=draw|shapes`、`body=limb|rigged|quad|morph`、`sig=<舞蹈 id>`、`song=cozy|disco|ocean|starlight`、`lang=en|zh`（只对这一次访问生效）、`miss=1`（第一次回应走「描述一支新舞」）、`sloppy=1`（只踩中 2 拍）覆盖默认选择。

## 语言

默认英文，中文可选：右上角 **EN / 中文** 切换，选择记在 localStorage（`dgr.lang.v1`），切换时页面会重新加载。没有记录时一律英文，不按浏览器语言预选。所有界面文字（包括原住民名字、性格、舞名）都在 `src/config/strings.en.json` 和 `strings.zh.json`，代码里通过 `src/i18n.js` 的 `t(key, vars)` 读取；两张表的键必须一致（有单元测试）。氛围和歌名读 `vibes.json` 的 `label` / `labelEn`、`title` / `titleEn`。玩家自己起的名字不翻译。

## 共享房间：本地模式和 Supabase

游戏只通过 `src/room/index.js` 的 `createRoom()` 读写房间。两份实现接口相同：

| | 本地模式（现在） | Supabase（**已写，一次都没真连过**） |
|---|---|---|
| 何时使用 | 没有配置环境变量时自动使用 | `.env.local` 里有 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` |
| 数据在哪 | 这台浏览器的 localStorage | `creatures`、`learns` 两张表（`supabase/schema.sql`） |
| 居民 | 20 个预置原住民 + 你在这台浏览器做的 | 所有人做的；首次连接时把 20 个原住民写进去（固定 id，重复写会被忽略） |
| 实时 | 同一浏览器的其他标签页 | Supabase Realtime |
| 角落显示 | 共享房间：本地模式 | 共享房间：已连接 |

接通步骤在 [supabase/SETUP.md](supabase/SETUP.md)（建项目、跑 `schema.sql`、自己建 `.env.local`）。连接失败会自动退回本地模式并在角落写明原因。没有登录：浏览器只记住"我的生物"的 id。图片缩到 256px 的 WebP 存成 data URL。`tests/unit/room.test.js` 用假的客户端测了 Supabase 实现的读写、校验和原住民播种；真实的权限规则（RLS）、Realtime 和 `move_popularity` 视图没有验证。

## V2Fun：哪些是模拟，哪些已接通

**现在全部是模拟（替身）。** 参赛额度还没到账，真实接口一次都没有调用过。游戏只通过 `src/v2fun/index.js` 的 8 个方法使用 V2Fun；每个方法都有两份实现：`mock.js`（本地替身）和 `real.js`（按官方文档写的真实调用，**未经实测**）。换成真实调用不需要改游戏逻辑。

| 游戏里的用途 | 方法 | V2Fun 接口 | 现在的替身 | 真实调用 |
|---|---|---|---|---|
| AI 看图：它是什么、怎么跳 | `captionImage` | `POST /images/captions` | 按轮廓的形状（圆、扁、细、方）猜 | 已写，未测 |
| 把画稿整理成贴纸 / 照片抠图 | `editImage` | `POST /images/edits` | 原图返回 | 已写，未测；结果图还没有接回贴图 |
| 把图变成 3D 身体 | `imageTo3D` | `POST /3d_models/meshes`（+ `/3d_models/conversions` 转 GLB） | 不返回模型，游戏把图"吹"成鼓鼓的立体贴纸 | 已写，未测；GLB 加载器 `src/creatures/glbObject.js` 未测 |
| 给有手脚的生物套动作 | `animateModel` | `POST /motions/animations` | 不做事，用通用骨骼 + 本体颜色的四肢 | 已写，未测；结果还没有接进播放 |
| 招牌舞：上传跳舞视频 | `detectMotion` | `POST /videos/motion_detections` | 返回一段本地 CMU 动捕 | 已写，未测 |
| 招牌舞：一句话找动作 | `searchMotions` | `POST /motions/retrievals` | 在 12 支本地舞蹈的关键词里匹配 | 已写，未测 |

`generateImage` 和 `rankTexts` 仍在适配层里，但新流程不再使用。画出来的生物以后的路线是：改图接口把涂鸦变成干净的正面卡通角色图，再图生 3D（孵化步骤已经按这个顺序调用替身，结果还没有接回模型）。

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
| `assets/mocap/*.bvh`（6 段动捕，切成 12 支舞：18_15 小鸡舞、55_01、55_02 兰巴达、55_12 跳舞的熊、55_27 跳舞的蚂蚁、60_01 萨尔萨） | CMU Graphics Lab Motion Capture Database（mocap.cs.cmu.edu），BVH 版来自 GitHub 镜像 una-dinosauria/cmu-mocap | 可免费使用并放进作品，不能直接转卖数据本身 |
| 房间、原住民、道具、世界碎片、蛋、彩纸 | 代码生成（three.js 几何体） | 无第三方素材 |
| 音乐、音效、嗓音 | Web Audio 实时合成（`src/audio/`） | 无第三方素材 |
| 字体 | 系统字体（macOS 的楷体、苹方；其他系统回退到宋体、雅黑） | 不随包分发 |
| three.js 0.187、Vite 8、Vitest 4 | npm | MIT |

这 6 段 CMU 动捕是 V2Fun 动捕的**替身**。招牌舞将来应当是 V2Fun 视频动捕或动作库里的动作。

## 代码结构

| 路径 | 作用 |
|---|---|
| `src/main.js` | 启动、帧循环、脚本化运行的钩子（`window.game`） |
| `src/game/flow.js` | 整个体验的脚本：进门 → 创造 → 孵化 → 招牌舞 → 交朋友 → 换歌合跳 → 分享 |
| `src/game/rules.js` | 纯规则：性格与口味、舞步标签、跟拍判定、传播统计、站位（有单元测试） |
| `src/room/` | 共享房间适配层：`index.js` 选择实现，`local.js` 本地，`supabase.js` Supabase，`schema.js` 校验，`natives.js` 原住民 |
| `src/config/game.json`、`natives.json`、`vibes.json` | 所有可调数值、舞蹈、性格、氛围占位；20 个原住民；四个氛围的共享契约 |
| `src/config/strings.*.json`、`src/i18n.js` | 英文 / 中文字符串表和读取它的模块 |
| `src/v2fun/` | V2Fun 适配层：`index.js` 接口与日志，`mock.js` 替身，`real.js` 真实调用 |
| `src/creatures/` | `creature.js` 生物；`limbBody.js` 骨骼身体（通用四肢）；`shapeBody.js` 拼形状身体（每块挂在骨头上）；`morphBody.js` 软体；`puffy.js` 把图吹成立体；`residents.js` 由房间数据造居民；`egg.js` 蛋 |
| `src/motion/` | BVH 读取与整理、拼接、舞蹈特征、舞蹈库、`measure.js` 开机时量出每支舞的标签 |
| `src/engine/` | 舞台与相机、卡通着色、房间、世界碎片、彩纸、音乐 |
| `src/ui/` | 创造界面、HUD、样式 |
| `tests/unit/rules.test.js`、`room.test.js`、`i18n.test.js` | 规则、共享房间适配层、语言与字符串表的单元测试 |

身体、动捕、拼接、卡通着色这些模块是从 `prototypes/dance-body-demo/` 的验证结果整理过来的；原型目录保持不动。

## 已知限制与没有验证的部分

- **Supabase 没有真连过**：只用假的客户端测过。接通后要看：建表脚本、权限规则、Realtime、原住民播种、图片大小。
- **V2Fun 没有真调用过**：全部是替身。
- **音乐和美术模块已接入，但没有人听过、看过实际效果**：开发用的内置浏览器不出声、帧率极低。换歌时音乐和房间变身是否对齐、音效是否合适、嗓音是否吵，都要在自己的 Chrome 里试。旧的 `src/engine/audio.js`、`room.js`、`worlds.js` 和 `game.json` 的 `vibeStandIns` 不再被使用，文件还留着。
- 快进（Speed up）不会加快音乐和跟拍，只加快走路和等待。
- **真实时间下的手感没有验证**：开发时的内置浏览器把画面限到约 1.5 帧/秒，跟拍是用脚本按节拍点击测的。真人点击的松紧（现在是 ±0.3 拍）、音乐与画面的同步、四首歌听起来如何，都要在自己的 Chrome 里试。
- **录视频没有实测**：`MediaRecorder` + `canvas.captureStream`，产物是 webm（Safari 可能不支持）；界面文字不会录进去，只有 3D 画面和音乐。
- **拍照造物**这一轮没有重新检查。
- 邀请链接在本地模式下只会把朋友带到他自己的房间；连上 Supabase 后才是同一间。
- 房间最多同时显示 24 个居民（你、你的朋友、最近加入的优先）；人多了以后的分页、举报、清理都没有做。任何人都能往共享房间写数据，没有防刷。
- 舞蹈动作没有和节拍对齐，只是循环速度跟着歌的 BPM，加上身体的节拍脉冲。
- "后腿站起来"的身体仍和"长出小手小脚"共用骨骼。真正的区别要等 V2Fun 的绑骨模型。
- 切换语言会重新加载页面（造物做到一半会丢）；玩家起的名字和 V2Fun 返回的文字不翻译；没有手柄支持；只在 macOS 的 Chrome 上检查过，没有在手机上检查过。

### 技术审核第 1 轮之后（2026-12-10）

- 共享房间里别人写入的每一行，读出来时都会清洗（`src/room/schema.js`），修不好的行直接丢掉；数据库一侧的同样约束在 `supabase/schema.sql` 末尾的 "hardening" 段，**接 Supabase 前要把这一段也跑一遍**。
- 没有登录，所以任何人都能往 `learns` 表写"谁学了谁的舞"，流行度可以被刷。这次比赛接受这个限制，只限制了格式和每分钟写入量。
- 共享房间中途连不上时，游戏会退回本机房间继续玩（角落显示"连不上，先存在这台设备"），那只生物只存在这台设备上。
- 画面吃力时会自动降低清晰度（`config.render.adaptive`），录像期间不变。
- 发布到静态站点后默认只用替身；要用真实 V2Fun，需要自己架一个带密钥的代理，并在构建时设 `VITE_V2FUN_PROXY`。本机开发代理现在只取白名单主机上的结果文件（可用 `V2FUN_ASSET_HOSTS` 追加）。
- 没验证：Supabase 真实连接、V2Fun 真实调用、手绘生物在另一台设备上的样子（只用数据核对了轮廓，没有肉眼看）。
