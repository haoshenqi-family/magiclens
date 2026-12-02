# MagicLens 词镜

把 magicbook 的阅读能力带到整个 Web 的 Chrome 扩展：在**任意网页**上划词翻译、查看单词详解、自动高亮生词、标记认识/生词、朗读，还可以随时唤起 AI 伴读。数据与词汇表和 [magicbook](https://github.com/haoshenqi-family/magicbook) 完全互通——整个互联网都是你的英文书。

> 命名寓意：透镜（lens）= 对准任意页面，透视出翻译、生词与朗读；与 magicbook 同姓 magic。

## 核心功能

### 划词即查

| 功能 | 说明 |
| --- | --- |
| 划词翻译 | **单个英文单词**自动直连金山词霸词典（免登录、百毫秒级），未命中回退 moon-well 翻译；**短语、句子及含中文的选区不自动翻译**——气泡突出「AI」按钮，点击把原文带入 AI 伴读输入框，「译」按钮保留为手动翻译；`iframe` 内（含 magicbook 阅读器 epub.js 正文）同样可用 |
| 单词详解 | 六板块结构化详解：基本意思 / 词源 / 搭配·用法·习语 / 变体与衍生词 / 同反义词 / 俚语冷知识；划词 `ran` 自动还原词目 `run`；服务端缓存，重复查询不重复计费 |
| 划词朗读 | 单词播真人词典美式音频，四级链路：**IndexedDB 本地缓存**（重复播放零网络零延迟）→ 有道词典直连 → moon-well 词典代理（跨设备共享缓存）→ 浏览器语音合成兜底；短语/句子直接合成；全程零积分 |
| 问 AI | 选区一键进 AI 伴读输入框，就着上下文继续问 |

### 生词管理

| 功能 | 说明 |
| --- | --- |
| 生词智能高亮 | 英文页自动扫描，按与 magicbook 阅读器**同一判定矩阵**（手动标记优先 + 难度档位兜底）给生词画波浪线（CSS Custom Highlight API，零 DOM 改动）；**悬浮生词直接弹出完整划词气泡**；SPA 动态内容增量判定。开关：popup 或 `Alt+U`，「重新扫描本页」在 popup |
| 标记认识 / 加入生词本 | 气泡一键标记，本页所有同词形（含常见变形）即时点亮/熄灭；数据写入与 magicbook 互通的生词本与阅读事件流 |

### 整页翻译

| 功能 | 说明 |
| --- | --- |
| 段落整页翻译 | 悬浮球「🌐 整页翻译」气泡、popup「整页翻译」按钮或快捷键 `Alt+A`（默认，可改），把当前网页的英文正文段落译成双语对照：段落进入视口才翻译（每批 ≤8 段，服务端合并为一次 LLM 调用），译文插在原段下方；左下角小徽标显示进度，点 ✕ 或再按一次快捷键即移除全部译文；页内缓存让重复开关**零请求零积分**。计费 = 每批未命中段落合并计 1 积分 + 服务端缓存命中段每段 1 积分；单次开启上限 100 段 |
| 悬停单段翻译 | 快捷键 `Alt+P`（默认，可改）或段末「译」按钮：只翻译鼠标所在的那一段（不必先开整页模式，按需计费），再按一次撤销该段；撤销/复活走页内缓存零积分 |

**快捷键**：设置页「快捷键」节可录制/清除（需含 Alt / Ctrl / ⌘ 任一修饰键，沉浸式翻译同款录制交互），默认 `Alt+A`=整页翻译开/关、`Alt+P`=悬停单段翻译（Mac 上 Alt=⌥ Option，开箱即用）；另有两个固定别名：**双击 Alt/⌥** 同样切换整页翻译、**按住 Shift** 悬停到正文段落即翻译该段；变更对已打开页面**即时生效**；正在输入文字的编辑框内与域名管理名单站点不触发。

### 正文朗读

| 功能 | 说明 |
| --- | --- |
| 段落朗读 | 鼠标移到正文段落，段末出现小圆 ▶（像 magicbook 一样贴在最后一行末尾），点击即用 **AI 音**朗读该段；播放中图标变 ■，再点即停；当前段高亮，长段落自动按句切分顺序播；正文用自定义元素承载的站点（如 Google 支持社区）同样可用 |
| 段末翻译 | 段末第二个小圆「译」：点一下只翻这一段（与 `Alt+P` 同一实现、同一计价），再点撤销，译文块内联在该段下方；段末只有这两个按钮，不附其它动作 |
| 整页连播 | 快捷键 `Alt+S`（默认，设置页可改）从当前视口起逐段朗读、自动滚屏；控制条支持暂停/继续、下一段、`1.0 / 0.75 / 0.5x` 变速与停止 |
| 右键菜单 | 页面右键「MagicLens 朗读本段」/「MagicLens 朗读全文 / 停止」；有选区时优先朗读包含选区的段落 |

默认走 moon-well TTS（`/tts/speak`，按字符计费、缓存命中 1 积分/段）；浏览器本地会缓存已合成段落，同一段重听零网络零积分。只处理顶层文档正文（`P/LI/引用/标题`，排除导航、页眉页脚、代码块与扩展自身 UI），单页最多 200 段。

### AI 伴读

| 功能 | 说明 |
| --- | --- |
| 伴读聊天抽屉 | 任意网页唤起 magicbook 同款 AI 伴读：流式对话、会话列表（网页会话带「[通用]」前缀）、跨书记忆与学情面板；回复中的本站链接安全渲染为可点链接 |
| 语音双向 | 🎤 录音转写进输入框（可编辑后发送，不自动发送）；🔊 每条回复可朗读（moon-well TTS，1 积分/次，长回复自动分段顺序播）；抽屉顶部语速按钮 **1.0 / 0.75 / 0.5x** 循环，变速不变调（换档下一段生效） |

### 常驻入口

| 功能 | 说明 |
| --- | --- |
| 悬浮球 | 设置页开启后，除 magicbook 站内（保留站点自带悬浮球）外的网页右下角显示扩展悬浮球：buddy 伙伴形象，hover 弹出径向快捷气泡（💬 伴读对话 / 〰 高亮开关 / 🌐 整页翻译 / 🎓 每日学习 / 📚 书库 / 👤 我）；**气泡与滚动复习词卡在 magicbook「伙伴」页的「伙伴悬浮球快捷动作」统一配置**（与站点悬浮球同一份配置，扩展专有三项带「仅扩展」标；未配置过=全部显示，配置对已打开页面自动校正生效）；可拖拽、吸附左右边缘并按站点记忆位置；首次安装有引导，默认关闭。**球上方常驻「滚动复习」词卡**（对齐 magicbook R285/R289）：SRS 到期词每 8 秒轮播、详情分页每页 ≤3 行（只读缓存零计费，无缓存自动回退简卡）、点「认识」移出队列；可暂停（▶/❚❚）、可收起成角标，状态按浏览器记忆 |
| 域名管理 | 设置页维护「禁用 MagicLens 的域名」名单（自动覆盖全部子域），弹窗可一键禁用/恢复当前站点；名单随浏览器账号同步，刷新后生效 |
| 设置页 | Authentik OIDC 登录（与 magicbook 同一账号），令牌自动保存并静默续期，登录状态显示当前账号名，**无需手动填任何 Token**；难度等级、词汇量测试等详细设置直达 magicbook「阅读设置」 |

## 安装（五步上手）

1. **下载**：从 [GitHub Releases](https://github.com/haoshenqi-family/magiclens/releases) 下载 `magiclens-extension-vX.Y.Z.zip` 并解压得到 `extension/`（想尝鲜可克隆仓库加载最新开发版）；
2. **加载**：Chrome 打开 `chrome://extensions`，右上角开启「开发者模式」→「加载已解压的扩展程序」→ 选择 `extension/` 目录；
3. **登录**：点扩展图标 → 「设置」→ **「登录」**，走 moon-well 统一登录页（Authentik，与 magicbook 同一账号；没有账号点「注册」走邀请制流程），成功后令牌自动保存、静默续期，并显示当前账号名；
4. **划词试试**：随便打开一个英文网页，选中一个单词——译文气泡立即弹出，点「详」看六板块详解；
5. **按需开启**：popup 里开「生词高亮」（快捷键 `Alt+U`），设置页里开「常驻入口」悬浮球；整页翻译按 `Alt+A`、悬停单段按 `Alt+P`（键位都可在设置页「快捷键」节改）。

### 更新

扩展**不上架 Chrome Web Store**，仅经 GitHub Releases 分发：每天首次激活扩展会检查一次最新正式版 Release，发现新正式版会系统通知并在 popup 提示，点击直达下载页。更新需重新下载 zip 并在 `chrome://extensions` 重载（无自动更新）。带 `X.Y.Z-时间戳` 后缀的是测试版（不发 Release、不提醒），纯 `X.Y.Z` 是正式版。

## 与 magicbook 的关系

插件是 magicbook 阅读能力的浏览器版——同一账号、同一后端（moon-well），划词翻译 / 生词本 / 长期记忆 / 伴读 AI 数据完全互通；magicbook 读书架里的电子书，MagicLens 把整个网页当作你的书。

## 架构

插件是纯前端，调用 [moon-well](https://github.com/haoshenqi-family/moon-well)（私有仓库）的 API：

```mermaid
flowchart LR
    U[你在任意网页划词] --> CS[content.js<br/>划词气泡 · Shadow DOM]
    CS -->|chrome.runtime.sendMessage| SW[background.js<br/>API 中转 · Bearer Token]
    SW -->|HTTPS| MW["moon-well（公网 moon-well.haoshenqi.top<br/>→ fnOS :8082）<br/>词汇 / 翻译 / 详解 / TTS / 积分"]
    MW --> ES[("ES 段落/详解缓存<br/>命中不重复计费")]
    SW -.->|"单词直查（miss 回退 moon-well）"| IC["金山词霸 suggest<br/>词典释义 · 免登录"]
```

- 所有 moon-well 请求经 background service worker 中转：MV3 中 content script 的 fetch 遵循页面源 CORS 规则，service worker 持有 `host_permissions` 豁免，且不受 http 页面混合内容限制。
- UI 全部挂在 closed Shadow DOM：与页面样式完全互不干扰。

## API 契约速查

以 moon-well 代码为准（`ReadingVocabularyController` / `VocabularyController` / `ReadingSettingsController`），统一包装 `Result{success, result, message}`：

| 端点 | 方法 | 请求体 | 说明 |
| --- | --- | --- | --- |
| `/vocabulary/reading/translate` | POST | `{text}`（1..2000） | 划词/选区翻译 → `{text, translation, source}` |
| `/vocabulary/reading/translate-batch` | POST | `{paragraphs[≤20], bookName?, chapter?}` | 段落批量翻译 → `List<String>` |
| `/vocabulary/reading/analyze` | POST | 阅读上下文（bookId 等可空） | 生词判定 → 需标注的词列表 |
| `/vocabulary/known/{word}` · `/unknown/{word}` | GET | — | 标记认识 / 入生词本 |
| `/vocabulary/detail/{word}` | GET | — | 单词详解：六板块结构化 JSON；变体入参自动还原词目 |
| `/vocabulary/reading/settings` | GET | — | 阅读偏好（也用作连接测试） |
| `/tts/speak` | POST | `{text}`（1..2000） | 伴读回复朗读：音频二进制（失败时为 Result 信封 JSON）；不带书上下文落 7 天临时缓存档 |
| `/tts/dict-voice` | POST | `{word}`（单个英文单词） | 划词发音四级链路第 3 级：词典真人音二进制（有道 dictvoice，非 TTS 合成；404=无词典音）；服务端 MinIO 永久缓存（moon-well R259） |
| `/learning/asr/transcribe` | POST | multipart `file`（wav，≤10MB） | 语音转写：伴读抽屉麦克风输入 → `{text}`；直传不落存储 |
| `/learning/srs/queue` | GET | — | 滚动复习：SRS 到期队列（due_at≤now 含积压，默认 20 条）→ 词卡轮播数据源（只读） |
| `/vocabulary/detail/cached-batch` | POST | `{words[≤50]}` | 滚动复习详情分页：批量取「已缓存详解」（只读缓存，miss 词不出现、绝不触发生成——对端 moon-well R248/magicbook R289） |
| `/learning/strands/lookup` | POST | `{word}`（≤64） | 金山直连查词补报四股台账：fire-and-forget，服务端同词同日幂等 |
| `/auth/enrollment-invite` | GET | —（匿名，无需登录） | 注册邀请链接下发：`{inviteUrl}`；链接唯一真值源在 moon-well Nacos（轮换改后端一处即生效，R61 起扩展不再内置） |

## 隐私

令牌只存浏览器本地（`chrome.storage.sync`），不经过任何第三方；详见 [PRIVACY.md](PRIVACY.md)。

## 关联项目

- [magicbook](https://github.com/haoshenqi-family/magicbook)：阅读站点（划词/高亮/伴读逻辑的移植来源）
- [moon-well](https://github.com/haoshenqi-family/moon-well)（私有）：后端 API
