# MagicLens 词镜 · 设计决策记录

来源：magicbook 仓库 `response.md` R118（Chrome 插件可行性评估）、R119（伴读聊天移植评估），2026-10-04。本文件沉淀其结论作为本项目的起点依据。

## 1. 核心决策：插件直连 moon-well，后端零改动

调研确认（实读代码）：magicbook 的阅读能力后端全部是 moon-well 薄代理（`cps/web.py` 的 `_moonwell_proxy`），真正逻辑都在 moon-well：

- 生词判定 `/vocabulary/reading/analyze`、划词翻译 `/vocabulary/reading/translate`、批量段落翻译 `/vocabulary/reading/translate-batch`（`ReadingVocabularyController`）
- 词标记 `GET /vocabulary/known|unknown/{word}`（known=移出学习队列，unknown=入生词本，`VocabularyController`）
- 阅读设置 `/vocabulary/reading/settings`（`ReadingSettingsController`）
- TTS `/tts/speak`（DashScope 非实时合成，65s 超时）
- 伴读 agent SSE（`AgentChatService` + 7 工具，`AgentChatRequest` 除 message 外全部可空，网页场景 bookId 传 null 即可）

关键宽容性：CORS 全开 `allowedOrigins("*")`；analyze 的 bookId/bookName/chapter 全部可空（缺省 0）；段落译文有 ES 缓存（同段落命中不重复计费）；积分按 token 计费。

因此插件不需要任何后端改造，直接复用。

## 2. MV3 形态的天然优势

- content script 直插主文档 → epub.js 里的 CSRF 自愈、iframe 坐标换算全部消失；
- 请求统一走 background service worker（`host_permissions` 豁免 CORS，且规避 http 页面混合内容限制）；
- UI 挂 closed Shadow DOM 与页面样式隔离。

## 3. 鉴权

moon-well 认证三通道：

| 通道 | 形态 | 插件采用 |
| --- | --- | --- |
| JWT Bearer | Authentik OIDC `/auth/oidc/exchange` 换取，access 7 天 / refresh 30 天 | 备选（P1+ 可做静默刷新） |
| `mk-` 静态 API-key | 存 `user.token`，`AuthHandlerInterceptor` 走数据库校验，无自助签发端点 | ✅ P0 采用（手动配置） |
| 内网信任头 `X-User-*` | `INTERNAL_TRUST_ENABLED=true` 才生效，语义是"agent 只出不进" | ❌ 插件不能依赖 |

> **更新（2026-10-07 R26 文档整理）**：上表为 R118/R119 评估时快照。现状：v0.3.0 起已采用 Authentik OIDC 登录（`/auth/oidc/login` → 回调页自动捕获）+ `/auth/refreshToken` 静默刷新，`mk-` 静态 key 手动配置通道已随登录化弃用；JWT 有效期为 access 30 天 / refresh 90 天（moon-well R101 起，`app.auth.*ExpireDay` 可配置）。

## 4. 风险与前置

1. **moon-well 无公网 HTTPS 入口**（fnOS 8082 仅内网）→ 需 Server 2 Traefik 加路由（如 `api.haoshenqi.top`）或仅内网/Tailscale 使用。
2. **JWT 刷新窗口 30 天** → 若走 JWT 需静默 refreshToken + 过期引导重登；P0 用不过期的 `mk-` key 回避。
3. **TTS 65s 超时** → 长段/慢网需 loading 态与降级（P0 先用浏览器 speechSynthesis，P2 接 moon-well 声音）。更新（2026-10-13 R43）：P0 的「本地朗读」已拆成两层——单个英文单词走有道 dictvoice 真人词库音频（免 key、无超时问题），浏览器 speechSynthesis 降为兜底；AI 声音仍待 P2。
4. **MV3 Service Worker 生命周期** → JSON 请求走 SW 无碍；P3 的 SSE 长连接应在 content script 侧消费（与页面同生命周期）或 offscreen document，不在 background 挂 300s 流。

## 5. 分期

- **P0（已交付）**：划词翻译 + 认识/生词标记 + 本地朗读 + 设置页（US1/US2）。
- **P0.5（已交付）**：AI 伴读聊天抽屉（R119 评估并入当前批次，与划词共享全部基建）+ moon-well 侧两改动（web prompt 分支 + skipMemoryExtract），设计见 `docs/project/_legacy/feat/chrome-extension/design/lld.md`。
- **P1（部分交付）**：生词智能高亮已交付（v0.5.0，2026-10-06，借鉴「明畅·个人词库」机制：CSS Custom Highlight API 渲染 + analyze 判定矩阵 + 视口懒渲染 + MutationObserver 增量，设计见 `docs/project/_legacy/feat/vocab-highlight/design/lld.md`）；v0.7.2（2026-10-07，R24）补多文档（iframe）支持——magicbook 阅读器正文在 epub.js 同源 iframe 里且阅读页标题为中文书名，引擎按文档多实例化 + 文档绑定早于首扫 + 逐文档正文采样门控（lld.md §6）；剩段落整页翻译（translate-batch）与 OIDC/JWT 相关收尾。
- **P2**：moon-well TTS 朗读（/tts/speak 音频播放状态机 + speechSynthesis 降级）。
- **储备**：chrome.sidePanel 兜底方案、Readability 深度正文抽取、右键菜单「问 AI」。

## 6. 版本与发布（2026-10-06，依据 requests.md R11；R18 改为 release 分支触发）

仓库已转 **public**。版本号两段式，发布全自动：

- **测试版 `X.Y.Z-YYYYMMDDHHmm`**：每次修改完成即递增（`version` 语义化 +1，时间戳写进 `version_name`），供 `chrome://extensions` 重载验证，**不触发发布**。
- **正式版 `X.Y.Z`**：**用户确认**可发布后，清理 `version_name` 时间戳推送到 `develop`，再由 AI merge `develop` 到 `release` 分支——push 到 `release` 才触发 [.github/workflows/release.yml](../../.github/workflows/release.yml)（R18 起，原 develop 触发已废除；`release` 分支随 R18 自 develop HEAD 建立）：打 `vX.Y.Z` tag、创建 GitHub Release、附 `extension/` 打包 zip；测试后缀或 Release 已存在均跳过。
- **分发渠道（2026-10-07，R23 决策）**：**仅通过 GitHub Releases 分发，不上架 Chrome Web Store**——避免注册费、`<all_urls>` 广泛权限深度审核与后续每次更新的审核维护成本；用户经开发者模式加载 zip 自装。商店上架材料已备好备用：[listing.md](webstore/listing.md)（listing 文案/权限理由/截图规格）与 [PRIVACY.md](../../PRIVACY.md)（隐私政策），未来决定上架时直接可用。注意 GitHub 分发的固有限制：扩展更新需手动重新下载 zip 并在 `chrome://extensions` 重载（无自动更新通道）。

**更新提醒（2026-12-02，R80）**：service worker 在浏览器启动/扩展安装激活时调用 GitHub `releases/latest`；`chrome.storage.local` 记录当天检查日期，一天最多出网一次。仅比较纯 `X.Y.Z` 正式版，发现高于当前 `version_name` 的版本时用系统通知提醒，点击直达 Releases；popup 打开时从同一检查结果兜底展示。带时间戳的测试版本不参与提醒。

## 7. 金山词霸直连快路径（2026-10-07，R15，v0.6.0）

**决策**：单词划词由 background service worker 直连金山词霸 suggest 接口（`dict-mobile.iciba.com`，免费无凭证，与 moon-well `IcibaDictClient` 同一端点同一解析口径），miss/异常静默回退 moon-well `/vocabulary/reading/translate`。moon-well 零改动，magicbook 不受影响。

> **更新（2026-10-27，R48/R55）**：直连域已从 `background.js` 拆到 `extension/iciba.js`，
> service worker 只消费模块公开键。R48 拆分时曾因按内部函数名解构导致划词运行时报错，
> R55 已修复并由 `scripts/check-extension-modules.js` 锁住跨文件导出契约；实现与边界见
> [`features/iciba-direct.md`](features/iciba-direct.md)。

- **动机**：原链路单词查询要绕行 浏览器→Traefik(Server 2)→Tailscale→fnOS→出网查金山（两段 TLS + 一段隧道）；R122 曾观测到浏览器→moon-well 入口间 ~5.9s 未解释盲区。直连一跳通常百毫秒级，且免登录（未登录用户单词翻译也可用）。
- **权限**：manifest 本就 `host_permissions: ["<all_urls>"]`，无新增权限。
- **词干还原**：background.js 内置 JS 版 Porter，对齐 moon-well `WordStemmer` 依赖的 Lucene 8.3.0 `EnglishAnalyzer`（94 向量经真实 Lucene 实测逐一验证）。注意 Lucene 版与 1980 原始算法有两处规则差异（`bli→ble` 替代 `abli→able`、新增 `logi→log`），且 `wolves→wolv`、`agreed→agre` 才是 Lucene 实测输出（moon-well `WordStemmer` 注释里 `wolves→wolve` 的示例是 step1 中间值，非最终输出；行为结论「截出的非词由 iciba 自然 miss 降级 LLM」不受影响）。若未来 Java/JS 两份实现出现偏差，后果仅是金山多 miss 一次后回退后端（权威兜底），不会产生错误翻译。
- **缓存**：`chrome.storage.session`（会话级）512 条 LRU，含 miss 负缓存（接口不可用时同词不重复白等超时）；权威缓存仍在 moon-well ES（跨设备），故本地不做持久化。
- **超时**：直查 2.5s（后端 3s 同量级），超时负缓存并回退。
- **边界**：短语/句子/词典 miss 仍走 moon-well（时间大头是 LLM 生成本身，直连帮不了）；扩展直查后词典释义不再从插件侧写入 ES（magicbook 链路仍在写，无实际损失）。

## 8. 生词判定后端升级为词族口径（2026-10-07，R16，扩展零改动）

**决策**：单词的「认识/生词」判定按单词（屈折词族）而非页面表层形（token），由 moon-well 侧落地（`WordInflection` + `WordFamilyJudge`，analyze 与 familiar 同矩阵）；翻译/释义等信息提供仍按表层形 token。扩展端零改动、不升版本。

- **动机（R16 bug）**：服务端按精确 token 判定、客户端高亮按词族双向匹配——标记 installed 认识只写了精确词形，同页未标记的 install（CET4=3 > 用户档位）仍按词档兜底返回生词，重扫时经 `lemmaCandidates` 双向匹配把 installed 重新点亮。标记当下的消失只是前端全集清扫的临时效果。
- **后端语义**：自身显式标记 > 词族显式标记（认识优先）> 词族最小档位兜底；单词本/分级表查询按词族全集展开，跨页标记生效；派生词（installation）与不规则变形（ran/run）不在规则还原范围，维持独立判定（与扩展端同缺口）。
- **两端镜像约束**：moon-well `WordInflection.lemmaCandidates` 与本仓库 `highlight.js lemmaCandidates` 规则逐条一致，改任一侧必须同步另一侧并向量测试互为镜像（moon-well `WordInflectionTest`）。

## 9. 域名管理：按域名禁用插件（2026-10-07，R25，v0.8.0）

**决策**：`chrome.storage.sync` 新增 `disabledDomains: string[]`，条目为归一化 hostname，匹配语义「该域 + 全部子域」（无精确/仅子域两种模式——域名禁用的直觉语义就是整站别管，多一种模式多一份理解成本）；门控放 content script 注入层（content.js 主引擎与 highlight.js boot 各自判定，`common.js` 提供共享的归一化/匹配助手），禁用站零 UI、零 DOM 监听、零请求（highlight.js 保留判定所需的 chrome.runtime/storage 内部监听，页面 DOM 监听为零）。UI：options 名单管理 + popup 本站一键禁用/恢复。设计细节见 `docs/project/_legacy/feat/domain-management/design/lld.md`。

- **生效语义（统一）**：名单只决定新加载页面，变更后刷新生效。Why 不做运行中即时拆装：content.js 的 UI 与监听是顶层一次性装配，可逆化需把装配重写为 init/retire 对称结构，风险与收益不成比例（低频配置动作）。
- **highlight.js 的坑**：它有 storage.onChanged / Alt+U 等现成「重开路径」，只挡 boot 的话禁用站会被后续全局开关变化复活引擎；因此启动时把判定结果固化进 `siteDisabled` 并入 `shouldEngineRun()`，所有路径统一封死。
- **边界**：OIDC 登录回调捕获不受域名禁用影响（禁 moon-well 域不该废掉自己的登录回调）；chat.js 零改动（唯一入口是划词气泡「问 AI」，content 禁用即天然禁用）；不新增 permission；不做白名单模式与子路径粒度。

## 10. 错误文案卫生：技术细节不进 UI（2026-10-08，R32，v0.8.1）

**背景**：用户反馈（附截图）——moon-well 旧版把 LLM 网关异常拼进业务错误消息（`单词详解生成失败（LLM 超时或异常）: Magpie call failed: I/O error on POST request for "http://192.168.31.9:3425/..."`），内部拓扑与英文异常直达面板；「用户看不懂也不想了解」。

**决策（双层）**：
- **moon-well（权威层，R124 已上线，commit fba5ca4）**：所有 GlobalException/SSE onError 透传路径统一「干净中文文案给客户端 + 异常细节进服务端日志」；与 GlobalExceptionHandler 兜底分支既有哲学对齐。业务拒绝（积分不足等 BusinessException）保持原文案。LLM 客户端层消息（`Zhipu call failed: ...`）**保留不改**——`LlmTaskFailureClassifier` 按其文本分类、任务表持久化、R98 排障都依赖。
- **magiclens（防御层，v0.8.1）**：`common.js __magicLensUserFacingError(msg, fallback)`——疑似技术细节（URL/内部 IP/英文异常/网关标识）归一为通用文案并 `console.warn` 原文；干净业务文案原样放行（401/403 重新登录流程不受影响）。content.js（译/标记/详解）与 chat.js（SSE error/请求失败）接入。

## 11. iframe 内拖选划词补链（2026-10-10，R34，v0.8.2）

**背景**：magicbook R141/R143 把阅读器内置划词气泡下线，口径是「只隐藏 magiclens 已经实现的部分」。
但 R24 的多文档引擎只把**生词高亮**与**hover 生词 / 点高亮词弹气泡**两条交互搬进了同源 iframe，
「拖选→翻译」这条链路一直留在顶层文档——该缺口当年就写在 `docs/project/_legacy/feat/vocab-highlight/design/lld.md`
§6.5「已知边界（R25 候选）」里，并被判为「阅读场景影响小」。内置气泡下线后，这个"影响小"的缺口
变成用户可感知的故障：阅读器里选中单词毫无反应，而波浪线照常出现。

**根因（为什么高亮有效、选区无效）**：
- `manifest.json` 未声明 `all_frames` → content.js（气泡与划词流程）**只在顶层文档运行**；
- 高亮之所以能在 iframe 内工作，是 highlight.js 自己按文档实例化：往该文档注入 `::highlight()`
  样式表（`adoptedStyleSheets`，`::highlight()` 只认所在文档的样式表）、用该文档的
  IntersectionObserver 懒渲染，并把交互监听绑在**该文档**上；
- 但那些 per-doc 监听只有 `mousemove / mousedown / click / keydown / scroll`，**没有 `mouseup`**；
  iframe 内的 mouseup 既不跨文档冒泡到顶层，选区也不属于顶层 `window.getSelection()`，
  于是顶层的 `mouseup → processSelection → selectionInfo` 一次都不触发。

> **更新（2026-10-10，R36）——本节机制已被 §12 取代**：下面这条「只给 iframe 文档加绑 mouseup」
> 的落点有耦合缺陷（iframe 的选区监听长在生词高亮引擎的装配里），改走 all_frames 选区中继。
> 本节对根因的分析（为什么高亮有效、选区无效）仍然成立，保留原貌。

**决策**：在 highlight.js 的 per-doc 装配里**只给 iframe 文档**加绑 `mouseup`（顶层已有 content.js
处理，两处同绑会双开气泡、双发翻译请求；两个入口算出的矩形一个原生、一个换算，未必逐字相等，
不能指望 500ms 去重兜住），延迟 60ms 取该文档选区文本与 Range 矩形，按 `tokRect` 同款换算叠加
iframe 偏移，经新钩子 `__magicLensShowIframeSelection(text, rect)` 交给顶层气泡；content.js 把
`processSelection` 的呈现部分抽成共用的 `openBubble(text, word, rect)`，词形前缀匹配口径、
2000 字符上限、`autoTranslate` 与全部按钮因此与顶层天然一致，不复制第二套语义。

## 12. iframe 选区与高亮解耦：all_frames 选区中继（2026-10-10，R36，v0.8.4）

**背景**：R34 把 iframe 的 `mouseup` 绑在 `highlight.js` 的 per-doc 装配里（`setupDoc` 的 `on(st.doc, ...)`）。
该装配的存活条件写在 `shouldEngineRun()`（`highlight.js:35`）：`!siteDisabled && cfg.enabled && cfg.hlEnabled && token`。
于是「关掉生词高亮（popup 开关 / `Alt+U`）」或「未登录」时 `teardownDoc` 会摘掉全部 per-doc 监听，
**阅读器里的划词跟着一起失效**——划词是主能力，生词高亮只是它旁边的一个开关，两者生命周期被绑错了。

**用户决策口径**：不要为「顶层归 content.js、iframe 归 highlight.js」这种分工做妥协，因为未来 magicbook 的
阅读能力可能整体移植进 magiclens；选区采集要做成**与高亮无关、可复用的骨架**。

**方案**：
- 新增 `extension/selection-relay.js`，manifest 里作为**第二条 content_scripts 注入项**、`all_frames: true`、
  只挂这一个文件。它在**非顶层文档**监听 `mouseup`/`touchend`（延迟 60/80ms 等选区稳定，与顶层同节奏），
  取本文档选区文本与 Range 矩形，逐层累加 `frameElement` 的矩形把坐标换算到顶层视口，经
  `chrome.runtime.sendMessage({type:'ml:selection'})` 上报。顶层直接 return（那里的选区由 content.js 处理，
  两处同绑会双气泡、双发翻译请求）。
- `background.js` 新增 `ml:selection` 分支：`chrome.tabs.sendMessage(sender.tab.id, {type:'ml:openSelection', ...})`
  投回同一 tab。content script 用不了 `chrome.tabs`，这一跳中转是必须的；不指定 `frameId` 即投给该 tab 的
  全部文档，中继不认识该类型会自行忽略——**因此不需要新增 `"tabs"` 权限**（与既有 `ml:hl-toggle` 同一用法，
  host_permissions 已覆盖），R25「不新增 permission」的约束保持。
- `content.js` 把 R34 的 `window.__magicLensShowIframeSelection` 收归内部函数 `openIframeSelection`，由新增的
  `chrome.runtime.onMessage` 监听调用；气泡、按钮、2000 字符上限、`autoTranslate` 继续走同一 `openBubble`。
- `highlight.js` 撤掉 R34 的 `mouseup` 绑定与 `pushIframeSelection`。

**为什么气泡仍只在顶层**：跨文档采集统一后，呈现有唯一属主（Shadow DOM 一份、详解面板一份、伴读抽屉一份），
iframe 只做采集与坐标换算。这个「帧内采集 → background 路由 → 顶层呈现」骨架正是后续移植的通路：
朗读、标记、详解、整页翻译每加一项，都只是往同一对中继加消息类型，不必再往高亮引擎里塞生命周期。

**收起语义不变**：`highlight.js` 的 per-doc `mousedown`/`keydown`/`scroll` 经 `hideSelectionBubble()`
→ `window.__magicLensHideBubble()` 收的是顶层那一个气泡（`highlight.js:182`），所以中继打开的气泡
在 iframe 内点空白/Esc/滚动照样能关，无需新增路径。

**注入条件（2026-10-10 真机验证补上，v0.8.5）**：只写 `all_frames: true` 在 magicbook 阅读器里**仍然不生效**——
`epub.min.js` 的 iframe 渲染走 `srcdoc` 或 `contentWindow.document.write`（`grep srcdoc cps/static/js/libs/epub.min.js`
可见 `srcdoc":"write"` 的方法选择），那属于 `about:srcdoc` / `about:blank` 源，Chrome 默认**不会**把 content script
注入这类 frame，必须显式声明 `"match_origin_as_fallback": true`（Chrome 102+，本扩展 `minimum_chrome_version` 110 覆盖），
注入时继承创建者文档（即 magicbook 页面）的 URL 做匹配。这也解释了为什么同一页里「波浪线正常、拖选无反应」：
高亮是顶层 `highlight.js` 经 `contentDocument` 伸手绑的、不依赖子文档注入，而中继脚本压根没进那个 frame。
诊断入口：DevTools 控制台把上下文从 `top` 切到书本 frame，读 `window.__magicLensRelayLoaded`——`undefined` 即未注入。

**边界**：跨源 iframe 拿不到 `frameElement`，`toTopViewport` 返回 null 即不上报（与既有「跨源跳过」一致）；
嵌套多层靠逐层累加支持，仍受注入项自身范围限制。扩展刚更新而页面未刷新时上报无接收者，静默丢弃。

## 13. 能力握手标记：让宿主页面逐项判断「这条能力已被接管」（2026-10-10，R37，v0.8.6）

**背景**：magicbook R141/R143 把内置划词与波浪线做成静态下线后，「用户是否装了扩展、装的是不是带这条能力的版本、这条能力在此处是否真的通」三件事全被写死在宿主代码里。
v0.8.5 之前的实例就是代价：扩展装着、iframe 拖选不通，阅读器里划词凭空消失。

**为什么只能由扩展留标记**：网页不能枚举已安装扩展；未打包扩展（含 zip 加载）的 ID 随安装路径变化，宿主硬编码不了；`web_accessible_resources` 探测需要一个稳定 ID，等于要把 `key` 钉进 manifest，换来的仍然只是「装没装」而不是「这条能力在这里通不通」。
所以走 DOM 声明：content script 与页面共享 DOM，写 `documentElement.dataset.*`，宿主页面读得到（隔离世界不影响 DOM 可见性）。

**两个标记、各自粒度**：
| 标记 | 写在哪个文档 | 语义 | 写入/清除时机 |
| --- | --- | --- | --- |
| `data-magiclens-selection` | **每个被中继接管的子文档** | 本帧的拖选划词确实在被扩展处理 | `selection-relay.js` 激活时写；`about:srcdoc` 文档被替换 → 新文档重新注入重新写 |
| `data-magiclens-highlight` | **顶层文档** | 高亮引擎正在跑（它会跨文档标注本页所有 frame） | `boot()` / 开关重开路径写，`teardown()` 清 |

**Why 分能力而不是一个总标记**：波浪线的属主是顶层引擎（受 `Alt+U`、域名禁用、token 影响），划词的属主是帧内中继（受该 frame 能否注入影响），两者的失效条件不同。合成一个标记就会重现「装了 ≠ 通」的空白。
**Why 必须成对写清**：`teardown()` 不清标记的话，用户关掉高亮后宿主会永久让位，页面上一条波浪线都没有——这是本方案唯一的失效模式，所以清除与写入同权重。
**收回语义（R39 补）**：中继脚本在扩展重载后若发现上下文已失效，会 `retire()` 摘掉自己的监听并
**删掉本帧的 `data-magiclens-selection`**——否则宿主读到的是一个永远不会工作的声明，等于把它的内置实现
永久关掉。同理 `highlight.js` 的 `markTakenOver()` 对 `getManifest()` 失效异常直接放弃写入，宁可宿主保留
内置那份，也不留空声明。

**边界**：标记只表示「正在接管」，不表示「接管成功」（如 analyze 请求失败的词自然没线）；宿主据此做的让位判断是尽力而为，扩展未装载时宿主保留自己那份，功能不因检测而缺失。

## 14. 面板端点解包容错与失败可见（2026-10-14，R44，v0.8.11；同源 moon-well R173）

## 15. 架构评审任务拆分（2026-10-15，R45）

家族根 2026-10-14 架构评审对本仓的待办已拆分建档至 [`docs/project/_legacy/feat/arch-review-2026-10/design/overview.md`](../project/_legacy/feat/arch-review-2026-10/design/overview.md)。本轮仅建档登记，未改任何 `extension/` 代码。

## 16. 统一 RPC 门面 rpc.js（2026-10-15，R46，v0.8.12；架构评审 L1/L4/L5/L6）

**决策**：消息传输与失效分类收编 `rpc.js`（window/globalThis 双环境挂载）——send 同一失效分类器（同步抛/lastError 两路）、onInvalidated 退役钩子（content=retireOrphan、highlight=teardown，各自保留副作用）、MSG 消息类型表 16 键集中（发送端与 background case 同表，禁止裸字符串扩散）。三份薄包装（content {ok,error} / highlight 吞错返 null / chat Promise）保留各自契约不迁就——统一在传输层而非契约层，调用点零迁移。

**同批落地**：L4 令牌刷新/清凭据单点 `refreshOrClear`（callApi 401 与 ml:auth 同分支，R35 口径从注释对齐变代码单点）；L5 设置默认值单点 `__magicLensDefaults`（common.js 冻结表，五处内联默认与 DEFAULT_CFG 全部引用）；L6 失败可见（highlight analyze 失败 console.warn + storage.local 上报 + popup 常驻失败原因行；chat memory save/delete 补失败提示——降级逻辑不变，只消除「接口故障伪装成无生词/静默丢失」）。

**Why**：三份消息封装语义各异（{ok,error} / 吞错 null / Promise），R16/R24 类漂移靠注释对齐；X1 三端合围的 magiclens 侧（moon-well M4 包装兑底 + magicbook B5 统一解包已落地）。任务明细见 `docs/project/_legacy/feat/arch-review-2026-10/design/refactor-items.md` L1/L4/L5/L6。

**起因**：用户报告「伴读抽屉打开后，同一网站之前的记录都没了」。排查链：R43（朗读引擎）→ 顺带查面板数据链路 → 定位到 moon-well `/ai/agent` 的 8 个面板端点返回**裸 VO/数组**，而本仓 `background.js callApi` 按「统一 Result 包装」判定 `payload.success !== true`，于是成功响应被误判为失败；`chat.js refreshConversations()` 又写作 `if (!resp.ok) return;`，误判被静默吞掉。三者叠加的用户可见结果＝「历史凭空消失」，且界面上与「真的没有历史」完全同形。

**两条决策**：

1. **解包容错，与 magicbook 同口径**。`callApi` 的判定抽成纯函数 `unwrapMoonWellResponse(resp, payload)`：只有 HTTP 不成功 / 非 JSON / 显式 `success === false` 才算失败，其余取 `result`，裸 payload 原样透出——与 magicbook 侧 `ai_chat.js unwrap()` 完全一致（它早就容错，所以同一后端 magicbook 面板一直正常）。做成纯函数不碰 `fetch`/`storage`，是为了能把源码片段直接抽出来喂断言跑（本仓无测试框架，见 §14 验证）。
2. **失败必须在界面上说话**。会话列表拉取失败时，下拉里显示「⚠ 会话列表加载失败：<原因>」而不是留一个只有「＋ 新会话」的空列表；历史/记忆/学情三块原本已有错误态。**静默降级是排查成本最高的失败形态**——它把接口故障伪装成数据不存在，用户报上来的永远是「我的东西丢了」。

**容错不等于纵容**：权威形制仍是统一 `Result` 包装，后端那 8 个端点已在 moon-well R173 补齐并由两条形制断言锁住；本仓容错只是护栏，防止后端再漂移时又演变成「数据消失」。

**验证**：抽出 `background.js` 里真实的 `unwrapMoonWellResponse` 源码，node 跑 12 条断言全过——包装/裸数组/裸对象/空数组/`result:null` 五类成功形制都判成功；`success:false`、非 JSON、HTTP 500、401/403（带 `auth` 标记）四类失败形制都判失败；控制组用旧判定跑同一批 payload，裸数组与裸对象确实「判失败」，证明断言有鉴别力而非自证。

## 17. 宿主悬浮球优先：magicbook 站内扩展球让位（2026-10-27，R56，v0.8.20）

**决策**：`magicbook.haoshenqi.top` 及其全部子域由宿主 magicbook 保留站内悬浮球，
MagicLens 扩展悬浮球在这些域自动隐藏；其他网站继续按用户开关显示扩展球。

**为什么不让宿主探测扩展后隐藏**：

- magicbook 的 buddy 球通过全站 `layout.html` / 阅读器模板注入，承载读书上下文与站内快捷动作；
  扩展球是通用网页入口，能力更窄，冲突时应由能力更完整、上下文更准确的一方留任。
- 网页无法可靠枚举已安装扩展，未打包扩展 ID 还会随安装路径变化。让宿主反向探测会重复
  R37 能力握手已规避的不稳定前提。
- 域名让位是静态产品约束，不需要 DOM 轮询或跨端消息，也不会把「扩展是否加载成功」变成
  宿主球能否工作的前置条件。

**契约**：`common.js` 的 `__magicLensBallVisible(cfg, host, isTop)` 在原有
「主开关 × `ballEnabled` × 顶层文档 × 用户禁用名单」基础上增加冻结的
`__magicLensBallYieldDomains`。匹配复用 `__magicLensIsDisabledHost`，因此让位域同时覆盖
子域，但不会命中 `notmagicbook.haoshenqi.top` 这类相似域名。

**边界**：

- 只影响悬浮球，不影响 magicbook 站内的划词、高亮、标记与伴读抽屉。
- 不开放为用户配置：同一页面不能让两个常驻入口并存；用户若想关闭宿主球，应使用 magicbook
  自身设置。
- 旧域 `magicbook.haoyuhang.top` 已 301 到现域，让位名单无需重复登记。

## 18. 划词去向：单词直译，其余交给 AI（2026-10-29，R57，v0.8.21）

**背景**：自动翻译此前对任意选区都立即发起 `/vocabulary/reading/translate`。
单词直译能命中词典快路径，但短语、句子和中文选区往往更适合先交给伴读 AI；
未经选择的自动翻译既增加无意义请求，也让用户失去先补充问题意图的机会。

**决策**：

- 选区的唯一去向判定由 `common.js __magicLensSelectionAction(text)` 给出：
  首尾为字母、允许词内撇号/连字符的单个英文单词返回 `translate`；其他非空文本
  （短语、句子、含中文内容、数字/符号等）返回 `ai`；空文本返回 `none`。
- `content.js openBubble()` 仅在 `translate` 且 `autoTranslate=true` 时自动翻译。
  `ai` 选区不发出任何翻译请求，气泡把「AI」设为主按钮，并把单词专属的
  「详/认识/生词」隐藏；「译」保留为显式手动操作，不剥夺用户主动翻译能力。
- 点击「AI」仍走既有 `__magicLensAsk(text)` 链路。`chat.js` 按字面把选中文本
  复制进伴读输入框（不再包 `「」`），光标放到末尾，方便继续补问题后手动发送。
- 顶层拖选与 iframe 中继共用 `openBubble()`；悬浮/点高亮词走既有的单词直达路径，
  并显式恢复单词模式按钮。两条路径都继续自动翻译，moon-well 契约、background
  路由与 AI 发送协议零改动。

**边界**：

- `MAX_LEN=2000` 仍是翻译接口上限，自动与手动 `translate` 入口都检查；长文本
  交给 AI 时由伴读发送侧既有的 4000 字上限截断，不在气泡阶段误报「选区过长」。
- 中文判定覆盖 BMP 与扩展 A 区汉字；单个英文单词仍沿用与朗读一致的撇号/连字符口径。
- 数字、URL、代码、英中混排均归入 `ai`，不尝试猜测用户想翻译还是提问。

## 19. 划词发音四级链路：真人词音缓存与页面 CSP 解耦（2026-11-14，R66，v0.8.27；服务端 moon-well R259）

**背景**：R43 起单词发音走有道 dictvoice，但 content script 直接 `new Audio(词典外链)`：
零缓存、受宿主页 `media-src` CSP 管（严格站点被页面 CSP 打回机械音）、词典源单点。
用户拍板：缓存每个单词的真人发音；词典直连失效走后端（后端给的也必须是词典真人音，
不是 TTS 合成），后端也失效才机器合成；不预取。

**决策**：

- 四级的第 1~3 级全部收进 background SW（新消息 `ML_DICT_SPEAK`，rpc.js 注册表）：
  ① IndexedDB 词音缓存（库 `magiclens`/store `dictvoice`，软上限 3000 词 LRU，键=
  trim+弯撇号归一+小写，与 moon-well 服务端同口径）；② 有道 dictvoice 直连（SW fetch
  吃 host_permissions 豁免）；③ moon-well `POST /tts/dict-voice`（R259：服务端拉词典
  真人音落 MinIO 永久缓存 write-through，多设备共享、词典源变质时的存量保底）。
- content 收 base64 字节后走 Web Audio（`decodeAudioData` + BufferSource）播放，与
  宿主页 CSP 完全无涉；浏览器 speechSynthesis 机械声退居最终兜底（四级全空 / 短语
  句子 / 解码或自动播放策略拦截）。迟到响应与迟到回退经 `speakSeq` + `current.text`
  双闸作废。
- 全链路零积分零 key（R53 `/tts/speak` 与 SRS `word-audio` 都是 TTS 机械音，语义不同
  不复用）。

**边界**：

- 不预取：发音仍点 🔊 才取；缓存只加速重复播放与离线复播。
- 音色固定美音（type=2），英音（type=1）未开口径；词形不做屈折还原（trains 与 train
  词典音不同）。
- 集成套件 ml-speak 行升级为四级口径（SW 直连 fail-fast → 代理命中双断言）。

## 20. 段落整页翻译：攒批懒加载与内容性插入（2026-11-14，R67，v0.8.28；moon-well 零改动）

**决策**：P1 收尾项「段落整页翻译（translate-batch）」落地（§5 遗留清零）。新模块
`page-translate.js`（主清单注入，顶层 + 同源 iframe 经 contentDocument 伸手，§12 L165 口径）：
悬浮球「🌐 整页翻译」气泡（经 SW 转发 ML_PT_TOGGLE）与 popup 按钮按页开关；段落进视口才请求
（IO rootMargin 400px），**攒满 8 段或 800ms 即发、单飞行**，译文以兄弟块插原段下方（textContent-only）。

- **为什么攒批是契约级设计**：服务端把一次请求内的 miss 段合并为一次 LLM 调用（per-call 计费 1 积分）
  + 缓存命中段 1 积分/段——逐段发把 miss 路径放大 8 倍；批量让「一页英文」的成本从几十积分压到十几积分。
  服务端 ES 缓存命中仍计费，故页内再挂一层内存缓存挡 toggle 循环的重复扣费（双层省钱）。
- **Shadow DOM 口径的边界澄清**：AGENTS.md §0.2「UI 一律挂 closed Shadow DOM」管的是**UI 面板**
  （气泡/抽屉/chip）；译文块是**内容性插入**（magicbook 阅读器 `reading-translation` 同款形态），
  用内联 style 自包含——不注入全局样式表、不污染 window，约束的精神（样式隔离）不受损；
  状态 chip 照旧 closed Shadow DOM（`#magiclens-pt-host`）。译文块带 `data-magiclens-translation`
  标记，highlight.js `skipped()` 排除（译文英文词不进判定矩阵），划词/发现三处同步排除。
- **计费护栏**：按页手动开关（无全局设置键，刷新即回关闭）、单次开启 ≤100 段、失败段两端不缓存可重试。
  语义对齐 magicbook R291（顺序逐段 → 这里升级为批量顺序）与「整页翻译每加一项都只是往同一对中继加
  消息类型」的 §12 预言——本次只加了 ML_TRANSLATE_BATCH / ML_PT_TOGGLE 两条消息类型。

## 21. 悬浮球气泡逐项配置：registry 单源与双锁（2026-11-15，R69，v0.8.30）

**决策**：清 R54 登记的「可配置性 LLD 遗留」——悬浮球六个径向气泡（💬 伴读对话 / 〰 生词高亮 /
🌐 整页翻译 / 🎓 每日学习 / 📚 书库 / 👤 我的）+ 滚动复习词卡全部逐项可配置，入口在设置页
「悬浮球」区块（用户拍板）。核心是**结构性防复发**：把「新增气泡必须可配置」从口头纪律
变成代码契约。

- **单源**：`common.js __magicLensBallActions`（frozen 纯数据：id/icon/label/cfgKey）——
  ball.js 渲染、options.js 配置 UI、守卫对账三方共读这一份；run 处理器留在 ball.js 按 id
  映射（options 页不加载 ball.js，故表必须可独立求值）。`__magicLensDefaults` 新增
  `bubble*` × 6 + `ballReview`，默认全 true=升级零变化。
- **双锁**（check-ball-visibility.js）：锁 A=注册表 cfgKey ↔ defaults bubble*/ballReview
  键双向覆盖（ballReview 是词卡开关非气泡，单独断言）；锁 B=ball.js 禁私挂字面量 ACTIONS、
  RUNS 按 id 全覆盖、options.js 必须引用注册表。再加注册表注释里的三条纪律（⚠️ 新增气泡
  只改表一处）——下次加气泡若绕过配置面，守卫直接挂。
- **即时重建**：配置变更走 remove()+build(cfg)+applySavedPosition() 整体重建（R223 命名
  监听纪律下唯一对称拆装路径；位置/词卡状态从 storage 恢复）；sync() 按 visualSignature
  判重，token 等非视觉键不触发重建。
- **FAB 本体点击跟随配置**：chat 启用→开抽屉；被关→第一个启用气泡兜底；全关→
  ML_OPENOPTIONS 开设置页（用户永远有「重新开启」的回路）。零气泡时 openBubbles 早退
  （bubbles-open 还承担复习卡让位，空展开会误隐藏词卡）。

## 22. 悬浮球配置真值源迁 moon-well：两颗球同一份配置（2026-11-15，R70，v0.8.31；moon-well R260 + magicbook R294 接力）

**决策**：R69 的「扩展设置页本地开关」被用户纠偏——真意是**与 magicbook buddy 页同一份配置**。
真值源收敛到 moon-well `POST /buddy/quick-actions`（R225/R234 迁移时 javadoc 就写明「三端共用单一
配置源」的预留设计），扩展球只读。

- **分工**：moon-well R260 扩白名单（+highlight/page-translate/review，扩展专有三项）；
  magicbook R294 薄代理 + 存量懒迁移（stored=false 且 view_settings 有存量 → 代回填一次）
  + 离线兜底 + buddy 页配置面 7→10（扩展项带「仅扩展」标、宿主球按 HOST_ACTION_IDS 过滤）；
  magiclens R70 只读拉取。
- **扩展侧语义**：缓存先行（storage.local magiclens.ballQuickActions）+ 启动即拉取校正，
  签名变化才重建（球首屏零等待、断网用缓存）；`stored=true` 按 `selected ∩ registry`
  **服务端顺序**渲染、词卡=selected 含 'review'；`stored=false`=注册表全量（升级零变化）。
  R69 本地键（bubble*×6+ballReview）删除——单一真值不留影子开关。
- **防复发升级**：R69 双锁的锁 A 从「本地默认键对账」升级为**跨仓断言**（registry id ⊆
  moon-well BuddyService.QUICK_ACTION_IDS，`../moon-well` 同层文本解析）——新增气泡先扩
  后端白名单，buddy 页才能表达它；锁 B 增补「options 不得再引用 registry」（防本地开关复活）。
- **review 不是气泡**：词卡由 selected 含 'review' 驱动、不进 registry——宿主球无词卡是
  自然分化，一个 chip 管两端。

## 23. 翻译快捷键：扩展内录制式自定义 + 悬停单段翻译（2026-11-23，R71，v0.8.32；moon-well 零改动）

**决策**：给「整页翻译」「翻译段落」配快捷键（用户点名参考沉浸式翻译），**方案 A=扩展内
keydown 监听 + 设置页录制**（沉浸式翻译同款交互）；默认键位 `Alt+A`=整页开/关（与沉浸式
翻译一致）、`Alt+P`=悬停单段翻译。被否：方案 B `chrome.commands`——键位自定义 UI 归
`chrome://extensions/shortcuts`、扩展不可编程读写，与「快捷键设置」诉求不符；
`toggle-highlight`（Alt+U）维持 commands 现状不动。后果（方案 A 固有，与沉浸式一致）：
快捷键仅在网页聚焦时生效；iframe 内聚焦不响应。

- **键位串形制**：`修饰键(固定序 Alt,Ctrl,Meta,Shift)+"+"+e.code`（如 `Alt+KeyA`），
  存 chrome.storage.sync（`__magicLensDefaults` 两键，R46 单点纪律；`''`=禁用）。
  **Why 存 e.code 不存 e.key**：macOS Option 组合把 e.key 变死键字符（Alt+A→å、
  Alt+P→π），按 key 匹配在 Mac 整段失效。展示与匹配走 common.js 三件套
  （`__magicLensComboFromEvent/Matches/Label`，纯函数供 options/page-translate/守卫三方共用，
  Node 守卫锁契约）。
- **悬停单段翻译**（page-translate.js 内新增）：鼠标锚点（顶层 mousemove 记坐标）→
  `elementFromPoint → closest(TEXT_TAGS)` → 复用拆出的 `qualifies` 资格判定（与整页发现
  同门槛零漂移）。状态机：done→按=撤销（置 `dismissed` 防 MO 重扫复活，sessionCache
  保留译文=复活零计费）；pending/loading→忽略；idle/failed/新段→`start(false)` 保底开启
  （**不做全页发现**——否则视口段落被放大成批量计费）→ `enqueue` 走既有攒批管线。
- **触发守卫**：编辑态（input/textarea/select/contenteditable）不触发（mac 死键字符不搞
  双重效果）；扩展自建 shadow host（含伴读抽屉——closed shadow 重定向让外层只见 host div）
  显式忽略；域名禁用站静默；未命中组合零拦截（网页自身快捷键零干扰）；命中才
  `preventDefault+stopPropagation`。
- **设置页**：「快捷键」节两行录制框 + 清除；Esc 取消；与另一条冲突拒绝；storage 为唯一
  事实源，page-translate 经 `storage.onChanged` 即时采纳（已开页面免刷新）。
- **测试**：VM 契约段（combo round-trip + defaults + 装配静态断言）+ 集成套件
  `ml-shortcuts`（单段→撤销→编辑态→整页 5+1 缓存合批→关闭→未命中零拦截），
  guard 三向全绿。

### 23.1 R72 增补：双击 Alt 别名 + Shift 悬停单段 + Mac 键位说明（2026-11-23，v0.8.33）

核实沉浸式翻译官方口径（官方文档/FAQ）：整页开关=`Alt+A`；悬停段落翻译**无独立快捷键**，
是「按住 Shift + 悬停」且**默认关闭**（Shift 通吃双平台、避开 mac Option 死键，代价是
选区冲突误触，issue #1749 在讨论长按误触优化）；**「双击 Alt」不是官方功能**。用户拍板
**两个都加**（保留 Alt+A/Alt+P）：

- **双击 Alt/⌥ 切整页**（固定别名不进 storage）：裸 Alt（`code∈{AltLeft,AltRight}` 且仅
  altKey）两次 keydown 间隔 ≤500ms（`DOUBLE_ALT_MS`）→ 走 `toggle()` 同一路径；任何其他
  keydown 断连击；单次裸 Alt 不拦截不动作。
- **按住 Shift 悬停单段**：裸 Shift（`code∈{ShiftLeft,ShiftRight}` 且仅 shiftKey）→
  `translateParagraphAt(lastX, lastY)`，复用 Alt+P 全套状态机与资格闸。Why 敢默认启用而
  沉浸式默认关：触发前提是光标已悬停在合格段落上（`elementFromPoint` 资格闸），纯 Shift
  在其他位置零反应；Shift+Tab/方向键/字母均非裸 Shift 不命中。
- **修饰键 code 闸**（`__magicLensComboFromEvent`）：`code` 命中修饰键物理键
  （AltLeft 族）→ 返回 null——录制器自动「继续等待」（根修 `Alt+AltLeft` 怪串）、匹配器
  永不命中裸修饰键（双击连击不误碰已录串）。
- Mac 口径：Alt+A/Alt+P 在 Mac 即 ⌥A/⌥P（e.code 匹配，无平台分叉），设置页 hint 补
  「Mac 上 Alt=⌥ Option」说明。

更新（2026-12-09，R82，v0.8.42）：裸 Shift 悬停别名已移除。该别名会拦截裸 Shift 的
keydown，在页面输入大写字母（如 `Shift+S`）时造成字符丢失；段落翻译入口收敛为
`Alt+P` 与段末「译」。双击 Alt 别名与 R74 防误伤机制保留。

更新（2026-12-09，R83，v0.8.43）：翻译段落默认键位由 `Alt+P` 改为 `Alt+C`。
理由：左手位更近；误按成 `⌘C` 只是复制，不会像 `⌘R` 刷新页面；Windows Chrome
没有 `Alt+C` 默认绑定（`Alt+T` 会撞菜单助记键，已否）。已自定义的 storage 键位不被覆盖；
`Alt+A`、`Alt+S` 不变。

## 24. 网页正文段落朗读：默认 AI 音 + 段末 ▶ + 快捷键/右键菜单（2026-11-27，R75，v0.8.37）

**背景**：用户以 Anthropic《Building always-on agents》长文为例，问 MagicLens 能否「朗读段落」。
现状是「选中整段点 🔊」可读，但走浏览器 `speechSynthesis`（机械音、单段、无连播/高亮）；
用户拍板：**默认 AI 音、不做计费二次确认、快捷键 + 右键菜单、增加每段 ▶**。

**决策**：

- **独立模块 `page-speak.js`**，只装配顶层文档。段落发现复用「可见 + 非中文主导 + 排除代码/
  导航/扩展 UI」的正文口径（`P/LI/BLOCKQUOTE/DD/DT/H1-H6`，标题最短 8 字符、正文 40 字符，
  单页 ≤200 段）。magicbook 阅读器正文在 iframe 且站点已有段落朗读，本模块不抢。
- **默认 AI 音**：一律走 `ML_TTS_SPEAK → /tts/speak`（1..2000 字符）；超过 1800 字符用
  `__magicLensSplitForSpeech` 切句顺序播。不退回 `speechSynthesis`，避免「装了 AI 音却听到机械声」。
- **三种入口**：段落末尾悬浮 ▶（随段落 hover 出现在最后一行行尾，对齐 magicbook 段落工具；
  播放中变 ■ 可再点停止）；整页连播快捷键（默认 `Alt+S`，设置页可录制，`''`=禁用）；
  右键菜单「朗读本段」「朗读全文 / 停止」。右键带选区时优先朗读包含选区的段落。
- **播放器**：控制条（暂停/继续、下一段、`1.0/0.75/0.5x`、停止）+ 当前段高亮 + 自动滚屏；
  语速存 `chrome.storage.local magiclens.ttsSpeed`，与聊天朗读共用。播放优先 `<audio>` +
  `preservesPitch`（可暂停/变速不变调），宿主页 `media-src` 严格时回退 Web Audio。
- **成本与缓存**：听=消费仍是 moon-well 口径（首次 `floor(字符/50)`，服务端缓存命中 1 积分/段）。
  用户选「不二次确认」，因此用工程手段省钱：播放前预取下一段（SW single-flight 合并并发）、
  SW 新增**文本级 IndexedDB 音频缓存**（`ttsaudio` store，200 段 LRU、7 天 TTL，与 moon-well
  临时语音档同寿命）——同一段重听零网络零积分。长文首次全篇约「字符数/50」积分。
- **失败可见**：401 提示重新登录；积分不足/服务端错误把 moon-well 的干净文案显示在控制条上方，
  不静默降级成「没声音」。

**边界**：

- 仅顶层文档；同源 iframe 不装配；magicbook 域（含子域）整体让位宿主阅读器，避免双重朗读。
- 只读正文段落，不读表格单元格、代码块、表单、导航/页眉页脚与扩展自身 UI。
- 主开关在页面加载时判定；禁用站/关闭态零 UI 零监听。页面加载后再打开主开关需刷新。
- SPA 动态正文有 900ms 防抖重扫；连播中不重扫，避免播放引用失效。

## 25. 段末工具条只留「朗读 + 翻译」：译复用 Alt+P 状态机（2026-11-27，R76，v0.8.38）

**背景**：R75 把朗读入口放到段落末尾（对齐 magicbook 段落工具）后，用户要求「段落末尾的
翻译按钮也加上，只要这两个，其他不要」——即段末只保留 **▶ 朗读 / 译** 两个动作。

**决策**：

- **UI 仍在 `page-speak.js` 的同一个 shadow host**：`.mlr-hover` 由单按钮改为一组两个
  24px 圆钮（`.mlr-speak` / `.mlr-trans`），仍是一个固定定位的共享浮钮、不向宿主插 DOM；
  组宽 52px，贴段落最后一行行尾，右侧放不下时落到行下右对齐。
- **翻译不自建第二套状态机**：`page-translate.js` 把 R71 单段翻译核心抽成
  `translateParagraphEl(el)`，Alt+P / 按住 Shift 悬停 / 段末「译」三个入口共用它；
  只经 `window.__magicLensParagraphTranslate(State)` 暴露两个函数，`records`/队列/
  页内缓存/计费护栏都不外泄，也不复制资格口径。
- **不做「点了才报错」**：`__magicLensParagraphTranslateState(el)` 对未入 records 的段落
  按同一资格闸（≥40 字符、CJK ≤30%、排除代码/编辑器/扩展 UI）现场判定，不合格返回
  `n/a`，段末工具据此不渲染「译」——短标题（<40 字符，如本文 fixture 的 H1）只留 ▶。
- **按钮态**：`译` 在请求在途显示 `⟳`、已译显示 `is-done`（半透明，语义=再点撤销）；
  `▶` 保持 R75 语义（播放中 `■`，再点停止）。两个按钮状态都从各自真值源读，不互相推断。

更新（2026-12-09，R82，v0.8.42）：翻译入口不再包含裸 Shift 悬停；`Alt+P`、段末「译」
仍共用 `translateParagraphEl(el)`。

更新（2026-12-09，R83，v0.8.43）：翻译段落默认键位改为 `Alt+C`，段末「译」仍共用
`translateParagraphEl(el)`；旧 `Alt+P` 不再触发，已自定义键位保留。

**边界**：

- 段末工具**只有这两个按钮**：不提供标注/问 AI/复制等其它动作（用户明确拍板）。
- 与 Alt+C 同一份省钱口径：单段只发 1 段 `translate-batch`，页内缓存命中零请求，
  撤销不动网络；「译」不触发整页发现（`start(false)`），不会把一次点击放大成整页计费。
- 翻译块的插入/撤销仍归 `page-translate.js`（`data-magiclens-translation` 排除标记不变），
  朗读的高亮/滚屏互不干扰。

## 26. 正文块兼容自定义元素；自建 UI 点击不重采选区（2026-11-27，R78，v0.8.39）

**背景**：Google 支持社区帖子正文放在 `<html-blob>` 自定义元素里（整页 0 个 `<p>`），
`Alt+P` 报「未找到可翻译段落」、段末 ▶/译 不出现；同页气泡里点「译」无任何反馈。

**决策一：正文块解析收口到 `common.js`**（`__magicLensTextBlockSelector` /
`__magicLensClosestTextBlock`）——

- 标准段标签集并入 `HTML-BLOB`；未命中时从点击元素向上最多 8 层找「块级显示 + 文本 ≥40 字」
  的最近容器，兜住 div 承载正文的站点；
- 统一排除代码/编辑器/导航/页脚/地标 role，只解析候选，资格与计费口径仍归各模块；
- 优点：page-translate 与 page-speak 共用一份命中口径，不再各自维护标签集；
  代价：`html-blob` 整块按一段处理（`<br><br>` 多段帖子不细拆）。

**决策二：`mouseup` 落在 `#magiclens-*` UI 内一律不重采选区**——

- 点击气泡按钮会冒泡 `mouseup`，而 closed Shadow DOM 的点击不清页面选区；旧实现 60ms 后
  重新 `processSelection` → `openBubble` 重置 `current/seq/`提示文案，在途翻译回包被
  seq 判代丢弃，表现为「点译没反应」；
- 与既有 `onMouseDown` 同一道 `composedPath()` 闸：扩展自己的 UI 点击永不触发选区采集，
  页面正文划选不受影响。
