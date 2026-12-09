# response.md — 对话回应记录（仅保留最近 10 个 request 的回应）

> 归档索引：[response-R1-R10.md](response-archive/response-R1-R10.md) · [response-R11-R15.md](response-archive/response-R11-R15.md)（2026-10-07 R25 完成时补执行 R10/R20 漏掉的归档） · [response-R16.md](response-archive/response-R16.md)、[response-R17-R18.md](response-archive/response-R17-R18.md)（2026-10-08 R28 收口时搬移） · [response-R19.md](response-archive/response-R19.md)（2026-10-08 R29 完成时搬移） · [response-R20.md](response-archive/response-R20.md)（2026-10-08 R30 完成时搬移） · [response-R21-R22.md](response-archive/response-R21-R22.md)（2026-10-08 R32 完成时搬移） · [response-R23-R24.md](response-archive/response-R23-R24.md) · [response-R28.md](response-archive/response-R28.md) · [response-R25.md](response-archive/response-R25.md)（2026-10-10 R35 完成时搬移） · [response-R26.md](response-archive/response-R26.md)（2026-10-10 R36 写入触发轮转搬移） · [response-R27.md](response-archive/response-R27.md)（2026-10-10 R38 写入触发轮转搬移） · [response-R29.md](response-archive/response-R29.md)（2026-10-11 R40 写入触发轮转搬移） · [response-R30-R31.md](response-archive/response-R30-R31.md)（2026-10-11 R41 集成时窗口超限搬移） · [response-R32.md](response-archive/response-R32.md)（2026-10-13 R43 写入触发轮转搬移） · [response-R33.md](response-archive/response-R33.md)（2026-10-14 R44 写入触发轮转搬移） · [response-R34.md](response-archive/response-R34.md)（2026-10-15 R45 写入触发轮转搬移） · [response-R35-R38.md](response-archive/response-R35-R38.md)（2026-10-16 R50 写入触发轮转搬移，窗口回 10 条 request 内） · [response-R41.md](response-archive/response-R41.md)（2026-10-27 R56 写入触发轮转搬移） · [response-R45.md](response-archive/response-R45.md)（2026-10-21 R51 写入触发轮转搬移） · [response-R39.md](response-archive/response-R39.md)（2026-10-27 R52 写入触发轮转搬移） · [response-R46.md](response-archive/response-R46.md)（2026-10-27 R53 写入触发轮转搬移） · [response-R40.md](response-archive/response-R40.md)（2026-10-27 R54 写入触发轮转搬移） · [response-R47.md](response-archive/response-R47.md)（2026-10-27 R55 写入触发轮转搬移） · [response-R42.md](response-archive/response-R42.md)（2026-10-29 R57 写入触发轮转搬移） · [response-R43.md](response-archive/response-R43.md)（2026-11-02 R58 写入触发轮转搬移） · [response-R44.md](response-archive/response-R44.md)（2026-11-08 R59 写入触发轮转搬移） · [response-R59.md](response-archive/response-R59.md)（2026-11-23 R71 写入触发轮转搬移） · [response-R60.md](response-archive/response-R60.md)（2026-11-23 R72 写入触发轮转搬移） · [response-R62.md](response-archive/response-R62.md)（2026-11-23 R73 写入触发轮转搬移） · [response-R63.md](response-archive/response-R63.md)（2026-11-23 R74 写入触发轮转搬移） · [response-R64-R68.md](response-archive/response-R64-R68.md)（2026-11-27 R78 写入触发轮转搬移，窗口回 10 条） · [response-R71.md](response-archive/response-R71.md)（2026-12-09 R83 写入触发轮转搬移）

- `response-archive/response-R50-R52.md`：R50 docs v2 迁移 / R51 发布链纯文档跳过打包 / R52 伴读抽屉去 token+站内链接——2026-11-13 R62 写入触发轮转搬移（窗口 12→13 压回 10），原样搬移不改写

- `response-archive/response-R54.md`：R54 常驻入口悬浮球（buddy 形象+径向气泡+拖拽记忆，R56/R57 验收修订同节）——2026-11-15 R70 写入触发轮转搬移，原样搬移不改写

- `response-archive/response-R53.md`：R53 伴读抽屉语音双向（麦克风转写 + 回复朗读）——2026-11-13 R63 写入触发轮转搬移，原样搬移不改写

- `response-archive/response-R69-R70.md`：R69 悬浮球气泡逐项配置 / R70 悬浮球配置切 buddy 页服务端真值——2026-12-09 R82 写入触发轮转搬移，原样搬移不改写

- `response-archive/response-R71.md`：R71 翻译快捷键（Alt+A 整页开关 + Alt+P 悬停单段 + 设置页录制）——2026-12-09 R83 写入触发轮转搬移，原样搬移不改写

## 2026-12-09（R83：翻译段落默认快捷键 Alt+P → Alt+C）

### R83（用户：「`Alt+P` 有点儿太远了，不好按，有左半区不会跟浏览器，和操作系统快捷键冲突的组合键吗……`Alt+C` 吧 更好记」）

- **决策**：翻译段落默认键位 `Alt+P` → **`Alt+C`**。左手位更近；误按成 `⌘C` 只是复制，
  不会像 `⌘R` 那样刷新页面；Windows Chrome 无 `Alt+C` 默认绑定。`Alt+T` 因 Windows
  应用菜单助记键风险被否，`Alt+R` 因贴近 `⌘R` 被否，`Alt+G` 语义不如 C 直观。
- **不做迁移**：`chrome.storage.sync.get(defaults)` 只在键不存在时用新默认值——老用户
  已自定义的键位（含仍想用 `Alt+P` 的）继续生效，不被静默改写。`Alt+A` 整页、`Alt+S`
  朗读、双击 Alt 别名均不变。
- **落位**：`common.js` 默认值与注释、`page-translate.js` 兜底默认/模块注释、`page-speak.js`
  资格闸注释、`options.html` 说明、`README.md` 与 `page-read-aloud.md` 入口文案、
  `check-extension-modules.js` 默认值断言、`manifest` `0.8.43-202612091724` 测试版；
  `design.md` §23.1/§25 追加 R83 注记（历史 LLD/AC 不改写）。
- **回归锁**：集成套件 `ml-shortcuts` 正向改 `KeyC`，并在最前面加反向断言——悬停段落派发
  旧 `Alt+P` 必须零请求、零译文块；`ml-read-aloud` 注释同步 `Alt+C`；matrix 两行更新。
- **验证**：`node --check`；`check-extension-modules.js` 全绿；`guard.py --repo magiclens`
  20 行缺口 0；浏览器 `ml-shortcuts` 与全特性 20/20 PASS（`--ext` 指向本 worktree）。
- **遗留**：真机 AC 8 条待用户（`r83-shortcut-alt-c/ac/manual-ac.md`，重点 Windows `Alt+C`
  与输入框 `Option+C`）；正式发布待用户确认。

## 2026-12-09（R82：去掉 Shift 悬停翻译别名——避免吞掉大写字母输入）

### R82（用户：「magiclens 的 shift 快捷键去掉，太容易误触了，而且有 bug，会导致 s 无法输入，因为经常会被系统认为是 shift + S」）

- **根因**：R72 的裸 Shift 悬停别名在 `keydown` 捕获阶段直接
  `preventDefault()+stopPropagation()`。它在页面输入大写字母时抢走 `Shift+S` 的
  keydown，字符进不了输入框；该路径没有编辑态守卫，所以「悬停在正文上打字」尤其容易中招。
- **修复**：删除 `page-translate.js` 的裸 Shift 分支与 `BARE_SHIFT_RE` / `isBareShift`。
  段落翻译入口收敛为 `Alt+P`（默认，可录制）与段末「译」；双击 Alt 整页别名、R74 的
  repeat/静默窗/会话代防护全部保留。设置页与 README 文案同步移除 Shift 说明。
- **回归锁**：`check-extension-modules.js` 增加反向断言（禁止重新引入裸 Shift 别名）；
  集成套件 `ml-shortcuts` 改为「悬停合格段落派发裸 Shift 不拦截、不翻译、零请求」+
  「真实键入 Shift+S 必须得到大写 S」。用主检出旧扩展反向跑同用例可稳定 FAIL（已实测）。
- **验证**：`node --check` 全过；`check-extension-modules.js` 全绿；`guard.py --repo
  magiclens` 20 行缺口 0；浏览器全特性 **20/20 PASS**（`--ext` 指向本 worktree）。
- **版本/状态**：`0.8.42-202612091704` 测试版；LLD
  `iterations/1.0/r82-remove-shift-hover/lld.md`。待真机验收（重点：输入框打 `S` 正常、
  `Alt+P` 与段末「译」仍可用、双击 Alt 仍开关整页）；正式发布待用户确认。

## 2026-11-23（R72：翻译快捷键对齐沉浸式补充——双击 Alt 别名 + Shift 悬停单段 + Mac 说明）

### R72（用户：「悬停单段翻译 沉浸式翻译的快捷键是什么？我记得是按两下 alt，注意也要给 mac 用户提供快捷键」）

**先答核实**（官方文档/FAQ 实测，回复已附来源）：沉浸式翻译整页开关=`Alt+A`（我们 R71 已同键位）；悬停段落翻译**无独立快捷键**=「按住 Shift+悬停」且**默认关闭**（Shift 避开 mac Option 死键，代价选区冲突误触，官方 issue #1749 在讨论长按误触）；**「双击 Alt」不是官方功能**（用户记忆来自其他工具）。**Mac 现状**：R71 的 Alt+A/Alt+P 在 Mac 即 ⌥A/⌥P，e.code 匹配天然可用。**用户拍板：两个都加**。

**设计**（`iterations/1.0/r72-shortcut-it-parity/lld.md` + design.md §23.1）——①双击 Alt（裸 AltLeft/Right、仅 altKey、≤500ms `DOUBLE_ALT_MS`）走 `toggle()` 同路径；其他键断连击、单按不拦截零干扰；固定别名不进 storage（冗余别名不增设面）。②按住 Shift 悬停单段=裸 Shift（ShiftLeft/Right、仅 shiftKey）→ `translateParagraphAt(lastX,lastY)` 复用 Alt+P 全套状态机；**Why 敢默认启用而沉浸式默认关**：触发前提是光标悬停在合格段落上（elementFromPoint 资格闸），其他位置零反应；Shift+Tab/方向键/字母非裸 Shift 不命中。③**录制器怪串根修**：`__magicLensComboFromEvent` 拒修饰键物理 code（AltLeft 族→null）——录制器自动继续等待、匹配器永不命中裸修饰键（双击连击不误碰已录串），源头一处修三处受益。④options hint 补 Mac ⌥ 说明与两固定别名。

**落位**：common.js（COMBO_MOD_CODE_RE 闸）/page-translate.js（onAliasKeydown 独立监听，onInvalidated 一并退役）/options.html 文案/manifest **0.8.33-202611231637** 测试版；ops 套件 run.js `ml-shortcuts` 用例 +4 段（单按 Alt 零反应→断连击→双击 Alt 开（6 段全缓存零请求）→双击 Alt 关→Shift 悬停单段→Shift 撤销）、matrix 行 note 增补、e2e_bridge 不变（slug 同行）。moon-well 零改动。

**验证**：node --check 全过；check-extension-modules R71 段扩 R72 断言（修饰键 code 拒录 round-trip 反例、onAliasKeydown/DOUBLE_ALT_MS/BARE_*_RE 装配断言）全绿；guard.py 三向 18 行缺口 0；浏览器全特性 **18/18 PASS**、runner magiclens **21/21 PASS**。

**遗留**：真机 AC 待用户（R71 16 条 + R72 13 条，重点=双击窗口手感 500ms 是否合意、Shift 悬停误触观察）；正式发布 R66–R72 攒批次待用户确认；PingCode idea 待用户令。

## 2026-11-23（R73：缺陷——整页翻译「已译 0 段」，TreeWalker FILTER_REJECT 跳子树）

### R73（用户验收 R71/R72 时报：「段落翻译没有问题，整页翻译有问题」→ 症状确认：开了整页不翻译、chip 恒「已译 0 段」、同页 Alt+P 单段正常）

**定性**：非 R71/R72 回归，是 **R67 原始缺陷真机首测暴露**。根因=`rescanDoc` 元素级 TreeWalker 对不匹配元素返回 `FILTER_REJECT`——**REJECT 语义=连整棵子树一起剪**：真实页面 `<p>` 都嵌在 div/article 容器里，从 body 遇第一个容器即全灭 → 发现数恒 0；Alt+P 走 `elementFromPoint+closest` 不经 walker 故正常，症状完全吻合。**为何漏网**：E2E fixture 的 6 个 `<p>` 恰是 body 直接子元素（扁平结构侥幸绕过 walker 剪枝）。

**顺带发现同根因第二处**：`page-extract.js`（伴读「问 AI」网页上下文采集）第 32 行一字不差同款 REJECT——嵌套页面上伴读上下文也在采零（只带标题）。同次排查定位、同一行级修法，随 R73 一并修（条目注明，非无主修复）。highlight.js 的 SHOW_TEXT walker REJECT 打在无子树的文本节点上，无此缺陷不在范围。

**修复**：两处 `FILTER_REJECT` → `FILTER_SKIP`（只跳节点本身、继续下钻）+ ⚠️ 语义注释；**回归锁两把**：①fixture 嵌套化（`article.html` 正文包进 `<article><div class="prose">`，真实页面形态，扁平结构永不再掩护此缺陷）；②守卫 R73 段（page-translate/page-extract 禁含 FILTER_REJECT、必含 FILTER_SKIP、fixture 嵌套结构在册）。**TDD 顺序**：先嵌套 fixture 复现 FAIL（批量请求 0 次）→ 改 SKIP → 全绿。

**验证**：嵌套 fixture 下 `ml-page-translate`/`ml-shortcuts` 全过（6 段断言不变）；浏览器全特性 **18/18**、runner magiclens **21/21**、guard 三向 18 行缺口 0、模块契约守卫 6 段全绿。0.8.34-202611231721 测试版。

**遗留**：真机复测整页翻译（嵌套正文页应正常翻译）；正式发布 R66–R73 攒批次待用户确认；PingCode idea 待用户令。

## 2026-11-23（R74：缺陷——双击 Alt 键序误伤 + 在途回包跨会话重复渲染，浏览器实测发现）

### R74（用户令「使用浏览器测试一下」→ CfT 真实浏览器实测暴露两个键序/时序缺陷）

**实测环境**：CfT 加载 0.8.34 扩展 + 真实 dev moon-well 令牌 + 可信键盘事件（CDP Input 域），发现：①双击 Alt 开后 300ms 按 Alt+A → 撤销步失效、**同段两条不同译文**、chip「已译 13 段」；②页面出现重复真实翻译。

**插桩实锤**：①keydown 时间线 `t=11 双击第二击→ON` → `t=313 Alt+A 的 Alt down（303ms<500ms 窗口）被当下一组双击第二击→误 toggle` → `t=314 A→再 toggle`——「双击后 ≤500ms 内任何 Alt 组合键」其前半按都误判，长按 Alt 的 keydown 重复（e.repeat）同样中招（**R72 缺陷**）。②`sendBatch` 回包仅守 `!active`：快速 OFF→ON 时旧会话在途回包落进新会话重复插 DOM（**R67 潜伏**，误伤放大器）。

**修复**（page-translate.js）：`e.repeat` 守卫 + **静默确认窗**（第二击判定延迟 150ms，窗内任何其他 keydown 经 `cancelPendingDouble` 取消；stop 同步取消防幽灵 toggle）+ **会话代守卫**（`sessionSeq` 每次 start()+1，回包 stale 时仍写页内缓存——翻译费已花重开零计费——但跳过 DOM/chip/续发）。

**回归锁**：套件 `ml-shortcuts` +⑩（双击开→立刻 Alt+A→恰好关闭不复活、零幽灵 toggle、repeat 零反应）；守卫 R74 段（repeat/静默窗/三处 cancelPendingDouble/会话代四断言）。

**验证**：ml-shortcuts 全过；浏览器 18/18；guard 三向 18 行 0 缺口；契约守卫 7 段全绿；**CfT 真实浏览器端到端复测全过**——修复前失败的完整键序（整页→关→双击别名→Alt+P 单段→撤销）+ Wikipedia 真实页（首屏 8 段真实中文译文、scrollTo 后 IO 续批至 16 段、关闭清零），截图存档 /tmp/ml-browser-test/。0.8.35-202611232133 测试版。

**遗留**：真机抽查 AC（`r74-shortcut-misfire/ac/manual-ac.md` 8 条，重点=双击后快速 Alt+A 手感）；正式发布 R66–R74 攒批次待用户确认；PingCode idea 待用户令。

## 2026-11-27（R75：网页正文段落朗读——默认 AI 音 + 每段 ▶ + 快捷键/右键菜单）

### R75（用户：以 Anthropic《Building always-on agents》为例问「能让 magiclens 也朗读段落吗」→ 拍板「默认 AI 音 / 不弹计费确认 / 快捷键和右键菜单，增加每段 ▶」）

**做了什么**：新增 `extension/page-speak.js`，把网页正文变成可连播的「文章」——段落悬浮
「▶ 朗读」、`Alt+S` 整页连播（设置页可改）、右键「朗读本段 / 朗读全文」；当前段高亮并自动
滚屏，控制条支持暂停/继续、下一段、1.0/0.75/0.5 变速、停止。默认全程走 moon-well
`/tts/speak` AI 音（≤1800 字符切句顺序播），失败不回落浏览器机械音；401/积分不足文案在
控制条上方可见。

**省钱与口径**：用户拍板不做计费二次确认，因此 SW 增文本级 IndexedDB `ttsaudio` 缓存
（200 段 LRU / 7 天，与服务端临时语音档同寿命）+ `ttsInflight` single-flight；播放前预取
下一段，同一段重听零网络零积分。首次仍按 moon-well 口径 `floor(字符/50)` 计费、服务端缓存
命中 1 积分/段。UI 全挂 closed Shadow DOM `#magiclens-read-host`；只装配顶层文档
（magicbook 阅读器 iframe 交给站点自身朗读）；禁用站零 host 零监听。

**验证**：`node --check extension/*.js` 全过；`check-extension-modules.js` 新增 R75 契约段
全绿（AI 音链路/注入顺序/右键菜单/缓存/设置项/握手）；集成套件同任务同步 matrix +1
（ml-read-aloud，19 行）+ `e2e_bridge` +1 + `run.js` 用例（握手→悬浮▶→`/tts/speak`→
控制条 2/7→变速持久化→停止→Alt+S 再播），`guard.py` 19 行缺口 0；**浏览器全特性
19/19 PASS**（mock `/tts/speak` 改为可解码静音 WAV 以稳定观察播放条）。

**验收反馈（同日，0.8.37-202611271555）**：用户要求「朗读按钮放段落末尾，就像 magicbook
那样」。共享浮钮改为 **段末 24px 圆 ▶**：`Range.getClientRects()` 取段落最后一行，贴行尾
右侧与行垂直居中（末行顶到视口右缘时落到行下右对齐），滚动/自动滚屏跟随段落；播放中同一
按钮变 ■、请求在途为 ⟳，再点即停（对齐 magicbook R215 段落工具）。仍是一个固定按钮、
不向宿主插 DOM。E2E 增加「▶ 贴在最后一行行尾」位置断言与「▶→■→再点停止」链路；
`guard.py` 19 行缺口 0、**浏览器全特性 19/19 PASS**。

**遗留**：真机 AC 10 条待用户（`r75-page-read-aloud/ac/manual-ac.md`）；正式发布
R66–R75 攒批次待用户确认；PingCode idea 未建待用户令。

## 2026-11-27（R76：段末工具加「译」——只保留朗读 + 翻译两个按钮）

### R76（用户：R75 验收中追加「把段落末尾的翻译的按钮也加上，只要这两个，其他不要」）

**做了什么**：段末从单个 ▶ 扩为**一组两个 24px 圆钮**：`▶ 朗读` + `译`。位置仍是段落
最后一行行尾（右侧放不下落到行下右对齐），滚动跟随段落，仍是一个共享固定按钮、
不向宿主 DOM 插节点。段末**只有这两个动作**，不附标注/问 AI 等其它按钮。

**翻译怎么接**：不新建第二套翻译实现。`page-translate.js` 把 R71 的单段翻译核心抽成
`translateParagraphEl(el)`，`Alt+P`、按住 Shift 悬停、段末「译」三个入口共用它；
只暴露 `__magicLensParagraphTranslate(el)` 与 `__magicLensParagraphTranslateState(el)`，
资格闸/页内缓存/计费护栏/撤销语义都不复制。点「译」只发 **1 段** `translate-batch`
（`start(false)`，不会放大成整页计费）；再点撤销零请求，再点复活走页内缓存。

**不出现「点了才报错」**：状态接口对未翻译段落现场判资格（≥40 字符、CJK ≤30%、排除
代码/编辑器/扩展 UI），不合格返回 `n/a`，段末工具据此不渲染「译」——短标题只留 ▶，
与 `Alt+P` 同一口径。`译` 请求在途显示 `⟳`、已译显示 `is-done`（半透明，语义=再点撤销）。

**验证**：`node --check` 全过；契约守卫新增 R76 段（只两个按钮 / 状态机单源 / Alt+P 同函数）；
`ml-read-aloud` 增加「短标题无译 / 点译只发 1 段 / `is-done` / 撤销零新请求」断言后 PASS；
`guard.py` 19 行缺口 0；**浏览器全特性 19/19 PASS**。版本 0.8.38-202611271605 测试版。

**遗留**：真机 AC 10 条待用户（`r76-para-tools/ac/manual-ac.md`）；已随 **v0.8.38** 正式发布
（2026-11-27）。

## 2026-11-27（R77：发布正式版 v0.8.38）

### R77（用户：「release magiclens」）

**回应**：按 AGENTS.md §0.2 两段式执行正式发布，把 v0.8.24 之后攒批的 **R63–R76** 合成
正式版 **v0.8.38**。

**发布前闸门（正式发布态）**：`runner.py --repo magiclens --tier T1` **22/22 PASS**
（19 个浏览器特性 + 3 个静态守卫，0 FAIL / 0 SKIP，48s，报告
`reports/fnos-dev-T1-1795767375.json`）；`guard.py` magiclens 19 行缺口 0；`node --check`
全部扩展脚本通过。R75/R76 的手工 AC 中「视觉/手感」项需人眼，行为链路已由套件覆盖
（段末定位、▶→■→停止、译单段计费/撤销、缓存零请求等）。

**发布动作**：

- `2999bb7` chore(release)：`version_name` 去时间戳（`0.8.38-202611271605` → `0.8.38`）
  push `develop`。
- `b5329b4` release 合并提交：在 `origin/release` 头上 `--no-ff` 合并 `origin/develop`
  push `release`；合并后 `git diff --stat origin/develop HEAD` 为空（测的就是发的）。

**发布产物验证**：workflow run `45964579755` 成功（改动范围判定 docs-only=false）；
GitHub Release **v0.8.38**（Latest，2026-11-27T08:18:09Z），资产
`magiclens-extension-v0.8.38.zip`（148187 B），包内 `extension/manifest.json`
`version=0.8.38`、`version_name=0.8.38`。

**遗留**：真机装 v0.8.38 后按 `r75-page-read-aloud/ac/manual-ac.md`（10 条）与
`r76-para-tools/ac/manual-ac.md`（10 条）做视觉/手感抽查；PingCode 版本 Published 与
idea 回写待用户令（本仓 idea 未建）。

## 2026-11-27（R78：缺陷——气泡「译」点击无效 + Alt+P/段末工具识别不到 html-blob 正文）

### R78（用户：「这里点击翻译无效，快捷键也识别不到段落」（Google 支持社区截图））

- **根因 ①：点击气泡按钮会重开气泡，吞掉在途译文（content.js）**——气泡按钮的 `mouseup`
  冒泡到 `document`，旧 `onMouseUp` 无条件 60ms 后 `processSelection`；closed Shadow DOM
  的点击又不清页面选区，用户读完提示再点「译」时已越过 `claimSelection` 500ms 去重窗，
  `openBubble()` 重开并把 `current/seq/`「已选中…」文案重置，回包按 R68 判代规则被丢弃。
  真机表现就是「点『译』完全没反应」。
- **根因 ②：正文不在标准标签里（page-translate / page-speak）**——Google 支持社区帖子正文
  是 `<html-blob>…<br><br>…</html-blob>`，实测该页 `<p>` 数量为 0；`TEXT_TAGS`/`BLOCK_SEL`
  只认 `P/LI/…`，`closest()` 恒 null → `Alt+P` 只报「未找到可翻译段落」，段末 ▶/译 也不出现。
- **修复**：
  - `content.js`：`onMouseUp` 与 `onMouseDown` 同一道闸，`composedPath()` 命中任意
    `#magiclens-*` host 即忽略（不排 `processSelection`）。
  - `common.js`：新增 `__magicLensTextBlockSelector`（并入 `HTML-BLOB`）与
    `__magicLensClosestTextBlock()`（未命中时向上找最近的块级文本容器，兜住 div 正文站点；
    统一排除代码/编辑器/导航/页脚/地标 role）。
  - `page-translate.js`：`TEXT_TAGS` 引用共享选择器；`Alt+P` 改用共享解析器；整页发现遇到
    「html-blob 内含标准段落」时跳过外层，避免重复计费。
  - `page-speak.js`：`BLOCK_SEL` 并入 `html-blob`；悬停/右键改用共享解析器。
- **验证**：
  - `node --check` 四文件通过；`check-extension-modules.js` R71–R76 契约段全绿。
  - 集成套件同任务内同步：新增 `pages/google-community.html`（html-blob、0 个 `<p>`）；
    `ml-bubble-translate` 增「长选区点译 → 译文必须落进气泡」（去掉 mouseup 闸会 FAIL，
    已用旧文件反向验证）；`ml-shortcuts` 增 html-blob `Alt+P` 单段 + 撤销；`ml-read-aloud`
    增 html-blob 段末 ▶/译 + 单段翻译/撤销。`guard.py --repo magiclens` 19 行缺口 0；
    浏览器全特性 **19/19 PASS**。
  - 真实页面（CfT + 真实 Google 社区 URL + moon-well mock）：点「译」→
    `POST /vocabulary/reading/translate` 并渲染译文；`Alt+P` →
    `POST /vocabulary/reading/translate-batch` 并插入译文块；段末 ▶/译 贴末行行尾出现。
- **版本/状态**：`0.8.39-202611271639` 测试版；LLD `r78-blob-paragraphs/lld.md`、手工 AC
  `r78-blob-paragraphs/ac/manual-ac.md`（6 条）；L1 README / L2 design §26 / L3 两篇已回填。
  待真机验收；正式发布待用户确认。

## 2026-12-03（R81：发布 v0.8.41——账号名展示 + 正式版更新提醒）

**对 R81 的回应**：用户指令「magiclens 发一个 release」。按两段式发布：

- **闸门**：浏览器全特性 **20/20 PASS**（含 R80 更新提醒）；`guard.py --repo magiclens`
  20 行缺口 0；`node --check` 与 `check-extension-modules.js` 全绿。
- **发布**：`faf6074` 清理时间戳 → develop；`124fc76` 合入 release；workflow
  `47013782332` success；Release `v0.8.41` 正式发布，资产
  `magiclens-extension-v0.8.41.zip`（152062 B），包内 manifest 为纯 `0.8.41` 且含
  `notifications` 权限。
- **回滚**：保留 v0.8.38 Release zip；如需回滚，用户侧重新加载旧 zip；源码侧可 revert
  release merge 或回退到 `b5329b4`（需用户确认）。

**台账总结**：`requests.md` 第 81 条已回填发布证据；plan / R79 / R80 LLD 状态改为
已随 v0.8.41 正式发布。PingCode 回写待用户令。
