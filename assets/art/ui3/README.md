# UI 素材投放说明（ui3）

这里放的图会**直接替换**程序绘制的 UI 底板，不需要改代码。

## 命名
- 单态：`{key}.png`
- 多态：`{key}@{state}.png`（例：`card_cat@locked.png`、`btn_primary@pressed.png`）
- key / state 的完整清单见 `src/render/assetSlots.ts`，或向我要《UI 素材需求单》。

## 规格
- 全部 **@3x**：375×667 设计坐标 × 3。例：设计 190×74 → 导出 570×222。
- 格式：8 位 PNG（带透明）。不要 webp（iOS 微信兼容差），不要 JPG。
- 底板类必须是**九宫格可拉伸**：四角保持圆角与描边原样，四边只在一个方向上有变化，
  中间区域留纯色/渐变空白。切线位置见需求单 `ins`（@3x 像素）。
- 内容安全区：需求单 `pad` 以内不要放任何装饰，我们会把文字/图标放在那里。

## 落地顺序
1. `bg_game` / `bg_house`：整页背景先给，视觉基调立刻对。
2. `jar_body`：玻璃罐整只。
3. `card_score` / `card_next` / `panel_ear` / `card_reward` / `pill_unlock`：面板底板。
4. `btn_primary` / `btn_secondary` / `btn_square` / `pill_tab` / `card_cat` / `tag_state`：按钮与卡片。
5. icon 类：尺寸定尺，一张一张替换。
