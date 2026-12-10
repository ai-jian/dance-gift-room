# 美术接口补充（Creative Director 第 1 轮，2026-12-10）

给玩法会话接线用。全部从 `src/art/index.js` 导出或挂在 `createRoomArt()` 返回的 `room` 上。基础接线见共享笔记 `art-handover.md`。

## P0-4 标题页
- 机位：`import { titleShot, ENTER_SHOT } from './art/index.js'`
  - `titleShot(aspect)` → `{pos, target, fov, sweep}`。16:9 及更宽：pos `[0, 4.15, 13.3]`，target `[0, 1.0, -0.2]`，fov 34。更窄时位置不变、加大 fov（上限 58°，约到 4:5 都能装下全屋）；竖屏装不下时对准断开的地板，`sweep` 给两个 target 供来回摇镜。
  - 推镜终点 `ENTER_SHOT` = stage 的 `wide`（pos `[0, 2.7, 8.6]`，target `[0, 1, 0]`，fov 34，建议 2.6 秒）。记得把 `camera.fov` 设回并 `updateProjectionMatrix()`。
- 轮播：`room.startCarousel({ everySec: 6 })`；进屋时 `room.stopCarousel(firstVibe.id)`。无音乐时不要调 `room.onBeat`，房间按该氛围的 bpm 自己打拍。
- 标题页要看到瀑布，需要先 `room.setResidents(原住民 rows)`（海系居民的窗才会出现）。
- `setVibe` 连续调用安全：上一次变身会立刻收尾再开始新的。

## P1
- 回应特写：`room.focus(x, z)`（两只生物的中点）/ `room.unfocus()`。远处墙地降约 30% 亮度和饱和、屏幕暗角、中间一盏暖光，落地灯会探头。参数在 `FOCUS`（`src/art/moments.js`）。
- 交朋友：`room.celebrate(x, z, [identityColor(rowA), identityColor(rowB)])`：双色纸屑 + 金色音符 + 爱心，家具跳一下。
- 来源标记：`const badge = room.learnMarker(ownerRow); badge.position.y = creature.height + 0.28; creature.group.add(badge);`。纸气泡 + ♪，边框是主人的身份色和主人脚下标记的同一种图案（色弱可辨）；始终朝向镜头，随拍点头。取下：`creature.group.remove(badge)`。
- 玩家贴碎片：`const res = room.addResident(meRow, { fanfare: true })` → `{kind, world, slot, at:[x,y,z]}`，`at` 可给镜头看；同时发 `react` 事件 `{kind:'fragment-in', x, y, z}`。11 个位置满了会返回 null——请在玩家入住前留一个位置（少放一位原住民的碎片，或先 `room.removeResident(id)`）。`room.fragmentOf(id)` 可查位置。
- 点唱机菜单色块：`vibeSwatch(id)` → `{wall, floor, accent, accent2, ring, sky, css, image}`，`css` 可直接当 `background`；`image` 目前为 null（小图还没生成，见下）。
- 道具对生物有反应：`room.setParty(true/false)`——合跳时沙发每拍弹、落地灯每拍摇。

## 还没做 / 没验证
- 四张氛围小图 `assets/textures/vibes/vibe-<id>.jpg`（256×144）还没生成；`vibeSwatch().image` 会自动带上。
- `fanfare` 贴碎片动画没看过截图（演示里位置已满）。
- 特写暖光强度刚从 7.5 调到 3.2（之前把两只生物照得过曝），调后没重拍。
- 来源标记截图 `learn-marker.png` 拍了但没检查远景可辨度。
- 截图：`production/qa/evidence/art/` 的 `title-carousel.png`（瀑布 + 断地板 + 两种氛围同框）、`meet-focus-celebrate.png`、`learn-marker.png`、`rapid-vibes.png`。
