# 迭代计划 1.0（magiclens 项目）

> 对应迭代 `1.0`（2026-10-15 → 2026-10-30）。**外部项目管理系统已于 2026-11-18 弃用**；下表「需求载体」一律以 `docs/project/requests/requests.md` 台账为准，历史 idea 编号仅作留痕。
> 本文件 2026-10-18 建立（设计阶段补落），是迭代工作项清单与状态权威源。

## 目标

1. 朗读词典发音（R43）验收闭环（已随 v0.8.10 正式版发布）。
2. 派生词族判定缺口（R28 缺陷）设计定稿并进入开发（moon-well 双侧同步）。
3. 报错文案卫生（R32 缺陷）剩余接入点收尾设计定稿。

## 工作项清单

| 工作项 | 类型 | 需求载体 | 设计文档 | 状态（2026-10-18） |
| --- | --- | --- | --- | --- |
| MAGICLENS-1 R43 划词朗读补词典发音 | 用户故事 | （台账承载） | —（实现记录见 response-archive/response-R43 系列） | 已发布：df13c9d，随 v0.8.10 正式版上线（tag/Release 38356015482） |
| MAGICLENS-2 R28 派生词族判定缺口 | 缺陷 | （台账承载） | [r28-derived-word-family/](./r28-derived-word-family/)（本轮新增 HLD/LLD/AC 草案） | 设计草案 v1（双侧：moon-well WordInflection/WordFamilyJudge + 本仓 lemmaCandidates），待第二轮讨论 |
| MAGICLENS-3 R32 报错详情不暴露 | 缺陷 | （台账承载） | [r32-error-hygiene/](./r32-error-hygiene/)（本轮新增） | 防御层 v0.8.1 已上线；剩余接入点收尾设计草案 v1 |
| MAGICLENS-4 R46 架构评审波 1+2 真机验收 | 任务 | （台账承载） | — | 等用户真机验收，不在本轮设计范围 |
| MAGICLENS-5 R47 架构评审波 3 阶段二 | 用户故事 | （台账承载） | — | 开发中（bubble/detail-panel/tts 拆分），不在本轮设计范围 |
| MAGICLENS-6 R52 伴读抽屉对齐 magicbook R232/R233 | 用户故事 | （台账承载）（ML-51，In progress） | [r52-buddy-parity/](./r52-buddy-parity/)（LLD） | 已 merge 本地 develop（0.8.15 测试版），待真机验收（2026-10-27） |
| MAGICLENS-7 R53 伴读抽屉语音双向（对齐 magicbook R227） | 用户故事 | （台账承载）（ML-52，In progress） | [r53-buddy-voice/](./r53-buddy-voice/)（LLD） | 已 merge 本地 develop（0.8.16 测试版，与 R52 同树续作），待真机验收（2026-10-27） |
| MAGICLENS-8 R54 常驻入口悬浮球（设置开关 + 首次安装引导） | 用户故事 | （台账承载）（ML-53，In progress） | [r54-ball/](./r54-ball/)（LLD） | 已 merge 本地 develop（0.8.17 测试版，同树续作），待真机验收（2026-10-27） |
| MAGICLENS-9 R55 修复 R48 金山直连模块导出契约回归 | 缺陷 | （台账承载） | [r55-iciba-export/](./r55-iciba-export/)（LLD） | 已 merge 本地 develop（0.8.19 测试版），待真机验收（2026-10-27） |
| MAGICLENS-10 R56 magicbook 站内悬浮球去重 | 缺陷 | （台账承载） | [r56-ball-yield/](./r56-ball-yield/)（LLD） | 已 merge 本地 develop（0.8.20 测试版，同树续作），待真机验收（2026-10-27） |
| MAGICLENS-11 R57 划词仅单词直译，其余交给 AI | 用户故事 | （台账承载）（ML-54，In progress） | [r57-selection-ai/](./r57-selection-ai/)（LLD） | 开发完成（0.8.21 测试版），待真机验收（2026-10-29） |
| MAGICLENS-12 R63 滚动复习词卡 unknown message type（SW 版本漂移） | 缺陷 | （台账承载） | [r63-review-sw-skew/](./r63-review-sw-skew/)（LLD） | 已 merge 本地 develop（0.8.25-202611131705 测试版），待真机验收（2026-11-13） |
| MAGICLENS-13 R75 网页正文段落朗读（默认 AI 音 / 段末▶ / 快捷键+右键菜单） | 用户故事 | （台账承载） | [r75-page-read-aloud/](./r75-page-read-aloud/)（LLD + AC） | 已随 **v0.8.38** 正式发布（2026-11-27，GitHub Release + zip） |
| MAGICLENS-14 R76 段末工具加「译」（只保留朗读 + 翻译两个按钮） | 用户故事 | （台账承载） | [r76-para-tools/](./r76-para-tools/)（LLD + AC） | 已随 **v0.8.38** 正式发布（2026-11-27，GitHub Release + zip） |
| MAGICLENS-15 R78 缺陷：气泡「译」点击无效 + Alt+P/段末工具识别不到 html-blob 正文 | 缺陷 | （台账承载） | [r78-blob-paragraphs/](./r78-blob-paragraphs/)（LLD + AC） | 开发完成（0.8.39-202611271639 测试版），待真机验收 |
| MAGICLENS-16 R79 设置页登录状态显示账号名 | 修改意见 | （台账承载） | [r79-account-name/](./r79-account-name/)（LLD + AC） | 已随 **v0.8.41** 正式发布（2026-12-03，GitHub Release） |
| MAGICLENS-17 R80 正式版更新提醒 | 用户故事 | （台账承载） | [r80-update-reminder/](./r80-update-reminder/)（LLD + AC） | 已随 **v0.8.41** 正式发布（2026-12-03，GitHub Release） |
| MAGICLENS-18 R82 去掉 Shift 悬停翻译别名（避免吞大写字母） | 修改意见 | （台账承载） | [r82-remove-shift-hover/](./r82-remove-shift-hover/)（LLD） | 已随 **v0.8.43** 正式发布（2026-12-09，GitHub Release + zip） |
| MAGICLENS-19 R83 翻译段落默认快捷键改为 Alt+C | 修改意见 | （台账承载） | [r83-shortcut-alt-c/](./r83-shortcut-alt-c/)（LLD + AC） | 已随 **v0.8.43** 正式发布（2026-12-09，GitHub Release + zip） |
| MAGICLENS-20 R85 修复更新提醒同日重载不重算版本 | 缺陷 | （台账承载） | [r80-update-reminder/](./r80-update-reminder/)（LLD + AC 更新注记） | 已随 **v0.8.46** 正式发布（2026-12-28，GitHub Release + zip） |
| MAGICLENS-21 R86 设置页文案精简并加 GitHub 地址 | 修改意见 | （台账承载） | [r86-options-copy/](./r86-options-copy/)（LLD） | 已随 **v0.8.46** 正式发布（2026-12-28，GitHub Release + zip） |
| MAGICLENS-22 R87 设置页改为左侧标签分栏 | 修改意见 | （台账承载） | [r87-options-tabs/](./r87-options-tabs/)（LLD） | 已随 **v0.8.46** 正式发布（2026-12-28，GitHub Release + zip） |

## 备注

- R28 的 moon-well 侧改动跟随 magicbook 的迭代登记（moon-well 不单独建载体，需求落本仓台账）；开发时 moon-well 侧走 worktree（其主检出当前有并行会话在途）。
- 本仓无自动化测试：AC 以手测清单为准（`chrome://extensions` 重载实测）。
