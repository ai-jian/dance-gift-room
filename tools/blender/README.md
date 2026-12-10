# tools/blender — 模型压缩管线

把 V2Fun 文生 3D 的输出（约 50 万三角面、17–20 MB、3072 px PNG 贴图）变成网页能用的小模型
（≤ 7 000 面、512 px JPEG、≤ 450 KB）。无界面运行，需要 Blender 4.5 LTS。

| 脚本 | 作用 |
|---|---|
| `optimize_glb.py` | 合并网格 → 焊接 → 减面 → 强制连续法线 → 在低模上重烘底色（Cycles emission bake）→ 居中、落地、高度归一 → 导出 GLB。最后一行输出一条 JSON（面数、包围盒、贴图、字节数）。 |
| `render_preview.py` | 给一个 GLB 渲染一张预览 PNG（`--azim` `--elev` `--wire` `--flat`）。 |

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/optimize_glb.py -- in.glb assets/models/name.glb --tris 6000 --tex 512 --height 1.0
```

常用参数：`--tris`（目标面数）、`--tex`（贴图边长）、`--yaw`（绕竖轴转，让正面朝 +Z）、
`--crop-below 0.27`（裁掉底部 27 % 高度——生成器有时会给物体加个台子）、`--uv keep`（不重烘，沿用原 UV，快但接缝会漂）。

标准见 `design/art/art-bible.md` 第 8 节；各文件来源见 `assets/models/README.md`。
