## 2026-11-23（R74：缺陷——双击 Alt 键序误伤 + 在途回包跨会话重复渲染，浏览器实测发现）

### R74（用户令「使用浏览器测试一下」→ CfT 真实浏览器实测暴露两个键序/时序缺陷）

**实测环境**：CfT 加载 0.8.34 扩展 + 真实 dev moon-well 令牌 + 可信键盘事件（CDP Input 域），发现：①双击 Alt 开后 300ms 按 Alt+A → 撤销步失效、**同段两条不同译文**、chip「已译 13 段」；②页面出现重复真实翻译。

**插桩实锤**：①keydown 时间线 `t=11 双击第二击→ON` → `t=313 Alt+A 的 Alt down（303ms<500ms 窗口）被当下一组双击第二击→误 toggle` → `t=314 A→再 toggle`——「双击后 ≤500ms 内任何 Alt 组合键」其前半按都误判，长按 Alt 的 keydown 重复（e.repeat）同样中招（**R72 缺陷**）。②`sendBatch` 回包仅守 `!active`：快速 OFF→ON 时旧会话在途回包落进新会话重复插 DOM（**R67 潜伏**，误伤放大器）。

**修复**（page-translate.js）：`e.repeat` 守卫 + **静默确认窗**（第二击判定延迟 150ms，窗内任何其他 keydown 经 `cancelPendingDouble` 取消；stop 同步取消防幽灵 toggle）+ **会话代守卫**（`sessionSeq` 每次 start()+1，回包 stale 时仍写页内缓存——翻译费已花重开零计费——但跳过 DOM/chip/续发）。

**回归锁**：套件 `ml-shortcuts` +⑩（双击开→立刻 Alt+A→恰好关闭不复活、零幽灵 toggle、repeat 零反应）；守卫 R74 段（repeat/静默窗/三处 cancelPendingDouble/会话代四断言）。

**验证**：ml-shortcuts 全过；浏览器 18/18；guard 三向 18 行 0 缺口；契约守卫 7 段全绿；**CfT 真实浏览器端到端复测全过**——修复前失败的完整键序（整页→关→双击别名→Alt+P 单段→撤销）+ Wikipedia 真实页（首屏 8 段真实中文译文、scrollTo 后 IO 续批至 16 段、关闭清零），截图存档 /tmp/ml-browser-test/。0.8.35-202611232133 测试版。

**遗留**：真机抽查 AC（`r74-shortcut-misfire/ac/manual-ac.md` 8 条，重点=双击后快速 Alt+A 手感）；正式发布 R66–R74 攒批次待用户确认；PingCode idea 待用户令。
