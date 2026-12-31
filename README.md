# dsh-prism-ledger

DSH 桌面端插件包：一个安装包包含三个组件——**个性化（Prism）**、**消耗账本（Spend）** 与 **热力图（Heatmap）**，提供棱镜皮肤、像素伙伴、用量统计与本地账本、低余额提醒和可选的开屏动画。

宿主版本声明：`engines.dsh` 为 `>=0.4.0-rc.1`。具体兼容性以对应宿主版本的实际验收为准。

以下为宣传设计示意图，其中的账本数值仅作视觉示例。

![dsh-prism-ledger 宣传图](docs/promo-01-hero.jpg)

![Prism 个性化](docs/promo-02-prism.jpg)

![Spend 用量账本](docs/promo-03-ledger.jpg)

## 安装（DSH 桌面端）

1. 打开 DSH 桌面端的「插件」页，点击「添加插件」。
2. 填入 GitHub 仓库地址并安装：

   `https://github.com/xiaobaga281/dsh-prism-ledger`

3. 也可以到 GitHub Releases 页面下载最新版安装包 `dsh-prism-ledger-*.tgz` 后安装：

   <https://github.com/xiaobaga281/dsh-prism-ledger/releases/latest>

说明：当前源码版本为 1.0.12，变更详见 [更新日志](CHANGELOG.md)。本版发布渠道为 GitHub Releases，不代表 npm 上的安装包已更新。

## 自定义市场订阅

在 DSH 插件市场的订阅入口添加以下索引地址，即可查看棱镜账本的版本：

`https://raw.githubusercontent.com/xiaobaga281/dsh-prism-ledger/main/market/index.json`

该地址是本项目独立维护的市场源，不表示已被 DSH 官方市场或 dsh.so 收录。

## 功能与入口

### 个性化与开屏动画

入口：**「设置 → 通用设置 → 皮肤」** 分组。

- **配色与材质**：四套配色（黑曜、暖炭、晶石、雪石，支持关闭恢复宿主外观）、自动配对深浅色、强调色、光学磨砂强度与亮度调节。
- **伙伴与背景**：像素伙伴阵容、首页流体色散、对话背景同步。
- **开屏动画（默认关闭）**：可选「关」「波长解扰」或「地平光弧」。默认「关」时直接返回，不创建开屏遮罩、样式或后台绘制任务。
  - 开启后，若落在新建会话页，开屏鲸鱼会平滑飞向页面中的官方鲸鱼图标并衔接；若本次启动需要恢复上次对话，优先等待主会话区域与保存的会话 ID 匹配、可见且不在恢复中，再交接；若 4.5 秒后仍未恢复，则开始现有的安全淡出流程，不执行首页鲸鱼交接。
  - 「波长解扰」采用上涌版波面与鲸鱼衔接设计；支持时用 OffscreenCanvas Worker 绘制波面，并由合成器播放位移与透明度动画，减少宿主加载对开屏的干扰。Worker 不可用时回退到同一套主线程绘制。地平光弧保留原设计，为 Worker 初始化设置有界等待（普通模式 1.5 秒，减少动态效果模式 0.4 秒），失败或超时进入已有回退路径。
  - 开屏沿用宿主本次启动的深浅主题，以及插件配色和强调色；波长解扰的背景绘制同步已有亮度档位。
  - 播放中点击画面或按 `Esc` 可跳过，自动兼容系统「减少动态效果」设置。结束、跳过和卸载时会释放开屏动画资源；非法配色/强调色偏好会回退至有效默认值，避免该类配置阻断客户端后续加载。

### 消耗账本

入口：**「设置 → 账号与余额」** 余额卡片下方的「用量统计」区域，以及左侧栏底部的「余额与峰谷」条。

- **用量统计**：今日用量，以及近 7 天、近 30 天、累计用量、日均用量、缓存命中五项指标。服务端强制刷新（`refresh=1`）绕过统计结果缓存；普通扫描在途时，与其重叠的强刷请求合并为完成后一次新扫描，强刷执行中的同批请求共用结果。刷新失败且存在有效当日缓存时，带有 `cached: true` 和 `stale: true` 标记返回，避免把旧结果视作新数据。
- **用量构成**：输入、输出、缓存读取、缓存写入、**连续天数**（连续有使用记录的天数）共 5 项。不再单独展示「推理」指标，旧账本中的推理汇总字段会自动清理，历史用量数据保留。
- **热力与趋势**：每日用量热力图与 14 天趋势图，支持查看单日用量，悬停提示在页面滚动时自动收起。
- **低余额提醒**：可设置最低余额阈值（填 0 关闭），余额不足时在侧栏提醒条提示并可一键打开官方充值页。
- **侧栏余额条**：显示余额、赠金、今日用量和当前峰/谷状态与时段进度，点击前往官方「账号与余额」。
- **卡片按压倾斜**：默认关闭；可在「插件」页「消耗」组件的配置页「界面效果」中手动开启。

### 热力图

新会话页输入框下方展示可折叠的每日用量热力图，可在卡片上直接收起或展开，折叠状态记在本机；组件开关在「插件 → 热力图」中管理。

## 数据与隐私

- 本地账本默认保存在 `$DSH_HOME/storages/token-spend/ledger.json`；会话折叠缓存保存在同目录的 `fold-cache.json`。未设置 `DSH_HOME` 时，以 `~/.dsh` 为根目录（Windows 为 `%USERPROFILE%\.dsh`）。二者只在本机读写。
- 用量统计只在本机解析会话日志与余额数据，不上传对话内容；余额查询走 DSH 官方账户接口。
- 外观、开关与开屏偏好保存在本机 `localStorage` 的 `dsh-prism-ledger:prefs`；低余额阈值与卡片按压设置分存为 `dsh-prism-ledger/low-balance` 与 `dsh-prism-ledger/effects`；开屏脚本只读取本机 `dsh.sessions.current` 中的会话 ID 用于判断是否等待会话恢复，不修改会话数据。

## 目录结构

```text
index.js                  服务端入口：通过 webserver/index-inject 提前注入开屏脚本
splash.js                 开屏动画脚本（默认关闭；未开启时不创建 DOM、样式或 Worker）
client.js                 浏览器主包：皮肤、用量视图、热力图、像素伙伴（前缀内嵌去重后的开屏兜底）
ledger/                   消耗统计服务端组件：/token-spend/summary 接口与本地账本合并
heatmap/                  热力图服务端组件：/dsh-prism-ledger/heatmap-status 接口
locale/                   各组件在「插件」页的中英文名称与简介
cordis.patch.yml          组件组合声明（prism-ledger、prism-ledger-ledger、prism-ledger-heatmap）
docs/、screenshots.json   宣传图与市场截图清单
```

开屏脚本源码只在 `splash.js` 维护一份；`client.js` 前缀内嵌同一份脚本作为模块加载兜底，两者通过 `window.__dshPrismSplashPlayed` 去重，整页最多执行一次。

## 许可与致谢

本项目为独立维护的 DSH 社区插件（非 DSH 官方发行），包含对上游开源视觉设计及组件的适配与修改。GPL-3.0-only（见 `LICENSE`）。上游与第三方开源版权及许可声明见 `NOTICE`、`THIRD_PARTY_NOTICES.md` 与 `LICENSE.third-party-mit`。这些上游声明保留各来源项目当时的目录和功能描述，不代表本插件当前包含其全部目录或功能。

视觉与动效设计灵感来源于 [dsh-obsidian-prism](https://github.com/xzjhhh/dsh-obsidian-prism) 及上游 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)。
