# dsh-viral-radar

**Project links / 项目入口**: [Star this repository / 点 Star](https://github.com/xiaciyiding24/dsh-viral-radar/stargazers) · [Download release package / 下载插件包](https://github.com/xiaciyiding24/dsh-viral-radar/releases/download/v0.1.0/dsh-viral-radar-0.1.0.tgz) · [Release notes / 版本说明](https://github.com/xiaciyiding24/dsh-viral-radar/releases/tag/v0.1.0)


Cross-platform viral content radar for DeepSeek Harness — one skill that answers **what is trending, why it went viral, and whether you can replicate it**.

全平台爆款内容监控雷达（DSH 技能插件）——一个技能回答三件事：**全网什么在爆、为什么爆、我能不能跟**。

## What it does · 能做什么

The plugin registers one agent skill, `viral-content-radar`, with four workflows:

本插件注册一个 agent 技能 `viral-content-radar`，内含四大工作流：

| Flow · 流程 | What it does · 做什么 |
|---|---|
| A · Scan 扫描 | Sweep 13 platforms in 4 tiers (Bilibili/Douyin direct tools → hot boards → searchable web → manual feed), dedupe cross-platform reposts, cluster into topics, score with a 5-dimension model (heat 30 / fit 25 / replicability 20 / differentiation 15 / timeliness 10, pass ≥ 70), and write a scan report. 扫描 13 平台、去重聚类、五维打分、产出扫描报告 |
| B · Teardown 拆解 | Five-element viral-hook analysis, structure breakdown (3s hook → build → conflict → twist → CTA), audience profiling from ≥ 30 sampled comments/danmaku, cross-platform migration test and lifecycle stage. 爆点五要素、结构拆解、受众画像（≥30 条评论/弹幕采样）、跨平台迁移测试与生命周期判定 |
| C · Remake 出品 | Differentiated replication SOP: teardown table → change at least one axis → deliver copy + video script + image prompts, with an originality check (rewrite when overlap > 30%) and day-7 publish-result feedback. 差异化复刻：拆解表 → 至少换一项 → 文案/视频脚本/图片提示词三件套，原创性检查 + 发布 7 天效果回填 |
| D · Watch 监控 | Persistent watchlist (author/keyword/topic/board) with first-scan baselines, three alert event types, and scheduled rescans via `schedule_create`. 长期监控清单、首扫基线、三类告警事件、`schedule_create` 定时复扫 |

Coverage · 覆盖平台: Bilibili 哔哩哔哩 · Douyin 抖音 · Kuaishou 快手 · Weibo 微博 · Zhihu 知乎 · Toutiao 今日头条 · Xigua 西瓜视频 · WeChat Official Accounts 公众号 · Xiaohongshu 小红书 · Meipian 美篇 · Baijiahao 百家号 · Tieba 贴吧 · WeChat Channels 视频号.

Time windows · 时间窗: yesterday / 1 week / 2 weeks / 1 month / 3 months / 6 months / 1 year（昨天/一周/两周/一个月/三个月/半年/一年）.

## Design rules · 设计原则

- Evidence first: read the actual content (subtitles, frames, danmaku) before calling something a hit — never judge by title and view count alone. 先看内容再下结论，不只看标题和播放量。
- No fabricated numbers: every data point carries source and sampling time. 不编数据，每个数据点带来源与采样时间。
- Graceful degradation: every channel has a fallback matrix; degraded platforms are declared in the report. 每个通道有降级矩阵，降级必声明。
- Replication ≠ plagiarism: only structures, emotions and angles are borrowed; everything shipped is rewritten. 复刻≠抄袭，只借鉴结构与角度，产出全部重写。
- Budgeted: ≤ 60 tool calls per full run by default. 成本受控，默认全流程 ≤ 60 次调用。

## Install · 安装

In DSH: open the plugin market and install **dsh-viral-radar**, or run:

```bash
dsh plugin add dsh-viral-radar
```

Requires DSH ≥ 0.3.0-rc.4. No API keys, no runtime dependencies, no build scripts.

需要 DSH ≥ 0.3.0-rc.4。零配置、无 API Key、无运行时依赖。

## Use · 使用

Just ask · 直接对 agent 说：

- 「最近一周有什么爆款？」 → Flow A standard scan · 标准扫描
- 「这个视频为什么火：<link>」 → Flow B teardown · 拆解
- 「照这个给我做一条小红书版」 → Flow B → C · 拆解 + 出品
- 「帮我盯一下这个 UP 主」 → Flow D watchlist · 监控
- 「这个领域半年什么趋势」 → Flow A deep mode · 深度趋势

The skill is also model-invocable: it loads automatically when your request matches its triggers (爆款、热点监控、选题荒、爆款拆解、对标账号、逆向复刻 …).

技能同样可被模型自动调用：命中触发词（爆款、热点监控、选题荒、对标账号、逆向复刻等）时自动加载。

## Output · 落盘

All artifacts land in `爆款雷达/` inside your workspace · 所有产出写入工作区 `爆款雷达/`：

```
爆款雷达/
├── .config.json        # outputRoot + optional scoring weights · 输出目录与可选打分权重
├── scans/              # scan reports · 扫描报告
├── teardowns/          # teardown cards · 拆解卡
├── packages/           # remake packages (copy/script/image prompts) · 出品包
├── monitor/            # watchlist.json + scan records · 监控清单与记录
└── index.md            # index of everything · 全部产出索引
```

Scoring weights are configurable: put `{"scoring": {"weights": {...}, "passLine": 70}}` in `.config.json` to override the defaults for your niche. 打分权重可通过 `.config.json` 的 `scoring` 配置按领域覆盖。

## Structure · 仓库结构

```
index.js                       # cordis bundle entry: skill provider · 技能 provider 入口
cordis.patch.yml               # bundle layer declaration
skills/viral-content-radar/    # SKILL.md + references/ + templates/
locale/{en,zh}.json            # market display metadata · 市场展示元数据
docs/                          # detail page + preview artwork · 详情页与配图
icon.svg                       # plugin icon · 插件图标
```

## License

MIT © viral-content-radar authors

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
