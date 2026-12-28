## 2026-11-23（R72：翻译快捷键对齐沉浸式补充——双击 Alt 别名 + Shift 悬停单段 + Mac 说明）

### R72（用户：「悬停单段翻译 沉浸式翻译的快捷键是什么？我记得是按两下 alt，注意也要给 mac 用户提供快捷键」）

**先答核实**（官方文档/FAQ 实测，回复已附来源）：沉浸式翻译整页开关=`Alt+A`（我们 R71 已同键位）；悬停段落翻译**无独立快捷键**=「按住 Shift+悬停」且**默认关闭**（Shift 避开 mac Option 死键，代价选区冲突误触，官方 issue #1749 在讨论长按误触）；**「双击 Alt」不是官方功能**（用户记忆来自其他工具）。**Mac 现状**：R71 的 Alt+A/Alt+P 在 Mac 即 ⌥A/⌥P，e.code 匹配天然可用。**用户拍板：两个都加**。

**设计**（`iterations/1.0/r72-shortcut-it-parity/lld.md` + design.md §23.1）——①双击 Alt（裸 AltLeft/Right、仅 altKey、≤500ms `DOUBLE_ALT_MS`）走 `toggle()` 同路径；其他键断连击、单按不拦截零干扰；固定别名不进 storage（冗余别名不增设面）。②按住 Shift 悬停单段=裸 Shift（ShiftLeft/Right、仅 shiftKey）→ `translateParagraphAt(lastX,lastY)` 复用 Alt+P 全套状态机；**Why 敢默认启用而沉浸式默认关**：触发前提是光标悬停在合格段落上（elementFromPoint 资格闸），其他位置零反应；Shift+Tab/方向键/字母非裸 Shift 不命中。③**录制器怪串根修**：`__magicLensComboFromEvent` 拒修饰键物理 code（AltLeft 族→null）——录制器自动继续等待、匹配器永不命中裸修饰键（双击连击不误碰已录串），源头一处修三处受益。④options hint 补 Mac ⌥ 说明与两固定别名。

**落位**：common.js（COMBO_MOD_CODE_RE 闸）/page-translate.js（onAliasKeydown 独立监听，onInvalidated 一并退役）/options.html 文案/manifest **0.8.33-202611231637** 测试版；ops 套件 run.js `ml-shortcuts` 用例 +4 段（单按 Alt 零反应→断连击→双击 Alt 开（6 段全缓存零请求）→双击 Alt 关→Shift 悬停单段→Shift 撤销）、matrix 行 note 增补、e2e_bridge 不变（slug 同行）。moon-well 零改动。

**验证**：node --check 全过；check-extension-modules R71 段扩 R72 断言（修饰键 code 拒录 round-trip 反例、onAliasKeydown/DOUBLE_ALT_MS/BARE_*_RE 装配断言）全绿；guard.py 三向 18 行缺口 0；浏览器全特性 **18/18 PASS**、runner magiclens **21/21 PASS**。

**遗留**：真机 AC 待用户（R71 16 条 + R72 13 条，重点=双击窗口手感 500ms 是否合意、Shift 悬停误触观察）；正式发布 R66–R72 攒批次待用户确认；PingCode idea 待用户令。
