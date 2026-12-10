# 共享房间：Supabase 设置（约 5 分钟）

游戏在没有这些设置时也能跑：它会用浏览器本地的替身房间（只有你自己和预设的居民）。
做完下面三步，所有人就会看到同一个房间。

## 1. 新建项目
Supabase 控制台 → **New project**。名字可以叫 `dance-gift-room`；数据库密码自己设、自己保存；
区域选离你近的。等一两分钟建好。

## 2. 建表
左侧 **SQL Editor** → **New query** → 把 [`schema.sql`](schema.sql) 全部粘进去 → **Run**。
它会建好 `creatures`（每个人造的生物）、`learns`（谁学了谁的舞）、权限、统计视图和实时推送。

## 3. 把两个值填进本地文件
**Project Settings → API Keys**，复制 **Project URL** 和 **Publishable key**（`sb_publishable_` 开头；
只显示 anon public key 的话就用它）。在项目根目录新建 `.env.local`：

```
VITE_SUPABASE_URL=你的 Project URL
VITE_SUPABASE_ANON_KEY=你的 Publishable key
```

- `.env.local` 已在 `.gitignore` 里，不会推到 GitHub。
- 这两个值本来就会放进公开网页，安全靠第 2 步的权限。
- **不要**填 `service_role` 或 `secret` key。

填好后重启开发服务器（`npm run dev`），房间角落会显示"共享房间：已连接"。

## 隐藏不当作品
**Table Editor → creatures**，把那一行的 `hidden` 勾上，它就会从所有人的房间里消失。

## 2026-12-10 补充：安全加固

`schema.sql` 末尾新增了 "hardening" 段（图片 / 颜色 / 舞步格式约束、服务器盖时间戳、每分钟写入上限、房间上限 2000）。新建项目时整份文件一起跑即可；已经建过表的，单独把这一段再跑一次。

`VITE_SUPABASE_ANON_KEY` 只能填 anon / publishable key。填了 `sb_secret_…` 或 service_role 的 key，`vite build` 会直接报错，运行时也会拒绝并退回本机房间。

## 2026-12-10 补充：访问授权

如果房间显示 "offline — kept on this device"，浏览器控制台里有 `permission denied for table creatures`，说明项目没有自动把新表开放给网页。到 SQL Editor 里把 `schema.sql` 末尾的 "access grants" 三行跑一次即可（重复跑没关系）。
