# dsh-prism-ledger

DSH 插件包：一个安装包含三个组件——个性化（Prism）、消耗（Spend）与热力图（Heatmap）。

![dsh-prism-ledger 宣传图](docs/promo-01-hero.jpg)

## 宣传图

![Prism 个性化](docs/promo-02-prism.jpg)

![Spend 用量账本](docs/promo-03-ledger.jpg)

## 功能

- **个性化**：四套深浅配色、可切换强调色、光学磨砂材质、像素伙伴、首页流体色散与同步对话背景。
- **消耗**：本地统计 Token 用量，包含侧栏余额/峰谷行，以及嵌入官方「账号与余额」设置页的用量视图：用量构成、近 7 天/近 30 天/累计/日均/缓存命中统计、每日用量热力图、14 天趋势图与低余额提醒。用量悬浮提示与宿主菜单采用同款光学磨砂材质，滚动时自动收起。
- **热力图**：新会话输入框下方的每日用量热力图，展示每日活跃度与 Token 用量。

## 安装

```bash
npm install dsh-prism-ledger
```

插件清单包含在 `package.json` 的 `dsh` 字段中，入口见 `cordis.patch.yml`。

## 灵感来源

本项目的视觉与动效设计灵感来源于 [dsh-obsidian-prism](https://github.com/xzjhhh/dsh-obsidian-prism)。

## 许可

GPL-3.0-only，第三方组件声明见 `THIRD_PARTY_NOTICES.md` 与 `NOTICE`。

