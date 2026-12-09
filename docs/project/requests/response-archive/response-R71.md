## 2026-11-23（R71：翻译快捷键——Alt+A 整页开关 + Alt+P 悬停单段 + 设置页录制）

### R71（用户：「magiclens 的段落翻译是否已经发布了，加一个快捷键设置。给翻译段落和整页翻译增加快捷键，参考沉浸式翻译。」）

**先答问题**：R67 段落整页翻译**已开发完成、随测试版可用**（0.8.28 起，当前主检出 0.8.31），但**正式版未发布**（release 分支未 merge、无 GitHub Release，R66–R70 攒批次待用户确认按 §0.2 两段式），真机 AC 也未走。本 R71 在其上加快捷键。

**口径拍板**（AskUserQuestion 二轮确认）：①「翻译段落」快捷键=**悬停单段翻译**（翻译/撤销鼠标所在段，与沉浸式翻译「鼠标悬停段落翻译」同款），非与整页同开关；②默认键位 `Alt+A`=整页开/关（与沉浸式翻译一致）+ `Alt+P`=单段，设置页可录制/清除。

**设计决策**（详见 `iterations/1.0/r71-translate-shortcuts/lld.md` + design.md §23 ADR）——①**方案 A=扩展内 keydown 录制式**（沉浸式翻译同款），被否 chrome.commands（自定义 UI 归 Chrome 不可编程设置）；②键位串=`修饰键(固定序)+e.code` 存 storage.sync（**Why e.code**：mac Option 死键 å/π 使 e.key 匹配整段失效），''=禁用，defaults 两键进 `__magicLensDefaults`（R46 单点）；③combo 三件套（FromEvent/Matches/Label）落 common.js 纯函数（options 不加载 page-translate 同因 + Node 守卫可锁）；④单段=顶层 mousemove 记锚点 → elementFromPoint→closest(TEXT_TAGS)→`qualifies`（从 paragraphText 拆出的纯资格判定，两入口同门槛）；状态机 done→撤销（置 `dismissed` **防 MO 重扫复活**，sessionCache 留译文=复活零计费）、pending/loading→忽略、否则 `start(false)` 保底开启（**不做全页发现**，视口段落不得被放大成批量计费）→ enqueue 享既有攒批；⑤触发守卫=编辑态不触发（mac 死键不搞双重效果）+扩展自建 shadow host 忽略（closed shadow 重定向外层只见 host div，伴读抽屉打字不误触）+域名禁用站静默+未命中零拦截；命中才 preventDefault；⑥chip 分层重构：host/errBox 与 chipRow 拆开（inactive 时快捷键反馈走独立提示条 4s 消隐，✕ 的关闭语义只在 active 成立）——**坑：closed shadow 的 host.shadowRoot 恒 null，必须持 attachShadow 返回引用**。

**落位**：common.js（defaults+三件套）/ page-translate.js（keydown capture 分发+单段+start(discover) 增参+storage.onChanged 即时采纳）/ options.html+js（「快捷键」节录制器：Esc 取消、冲突拒绝、清除=禁用）/ manifest 0.8.32-202611231607 测试版。moon-well 零改动。

**验证**：node --check 全过；`check-extension-modules.js` +R71 契约段（combo round-trip/defaults 在册/page-translate 与 options 装配静态断言）全绿；套件同任务内同步：matrix +1（ml-shortcuts，18 行）、run.js 新特性用例（单段 1 请求 1 块→撤销零请求+900ms 防复活窗→编辑态守卫→Alt+A 两按=关再开、整页批次只含未缓存 5 段（**单段→整页不重复计费**实证）→再按关清干净→未命中零拦截）、e2e_bridge FEATURES +1，guard.py 三向全绿（缺口 0）；浏览器全特性回归 **18/18 PASS**、runner magiclens **21/21 PASS**。

**遗留**：真机 AC 待用户（`ac/manual-ac.md` 16 条：录制/即时生效/编辑态/禁用站/mac 死键）；正式发布待用户确认按 §0.2 两段式（可与 R66–R70 同车）；PingCode idea 未建待用户令（R66–R70 同口径）。
