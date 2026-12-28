## 2026-11-23（R73：缺陷——整页翻译「已译 0 段」，TreeWalker FILTER_REJECT 跳子树）

### R73（用户验收 R71/R72 时报：「段落翻译没有问题，整页翻译有问题」→ 症状确认：开了整页不翻译、chip 恒「已译 0 段」、同页 Alt+P 单段正常）

**定性**：非 R71/R72 回归，是 **R67 原始缺陷真机首测暴露**。根因=`rescanDoc` 元素级 TreeWalker 对不匹配元素返回 `FILTER_REJECT`——**REJECT 语义=连整棵子树一起剪**：真实页面 `<p>` 都嵌在 div/article 容器里，从 body 遇第一个容器即全灭 → 发现数恒 0；Alt+P 走 `elementFromPoint+closest` 不经 walker 故正常，症状完全吻合。**为何漏网**：E2E fixture 的 6 个 `<p>` 恰是 body 直接子元素（扁平结构侥幸绕过 walker 剪枝）。

**顺带发现同根因第二处**：`page-extract.js`（伴读「问 AI」网页上下文采集）第 32 行一字不差同款 REJECT——嵌套页面上伴读上下文也在采零（只带标题）。同次排查定位、同一行级修法，随 R73 一并修（条目注明，非无主修复）。highlight.js 的 SHOW_TEXT walker REJECT 打在无子树的文本节点上，无此缺陷不在范围。

**修复**：两处 `FILTER_REJECT` → `FILTER_SKIP`（只跳节点本身、继续下钻）+ ⚠️ 语义注释；**回归锁两把**：①fixture 嵌套化（`article.html` 正文包进 `<article><div class="prose">`，真实页面形态，扁平结构永不再掩护此缺陷）；②守卫 R73 段（page-translate/page-extract 禁含 FILTER_REJECT、必含 FILTER_SKIP、fixture 嵌套结构在册）。**TDD 顺序**：先嵌套 fixture 复现 FAIL（批量请求 0 次）→ 改 SKIP → 全绿。

**验证**：嵌套 fixture 下 `ml-page-translate`/`ml-shortcuts` 全过（6 段断言不变）；浏览器全特性 **18/18**、runner magiclens **21/21**、guard 三向 18 行缺口 0、模块契约守卫 6 段全绿。0.8.34-202611231721 测试版。

**遗留**：真机复测整页翻译（嵌套正文页应正常翻译）；正式发布 R66–R73 攒批次待用户确认；PingCode idea 待用户令。
