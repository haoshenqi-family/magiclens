状态：已随 **v0.8.43** 正式发布（2026-12-09，GitHub Release + zip）

# R82 LLD：移除裸 Shift 悬停翻译别名

## 背景

R72 把「按住 Shift 悬停单段」做成固定别名。监听器命中裸 Shift 后执行
`preventDefault` + `stopPropagation`，页面输入大写字母时（例如 `Shift+S`）keydown 被扩展
抢走，用户看到 `s` 无法输入。虽然原设计只匹配裸 Shift，但它占据的是网页基础输入路径，
误触代价高于快捷键收益。

## 决策

- 删除 `onAliasKeydown` 中的裸 Shift 分支及 `BARE_SHIFT_RE` / `isBareShift`。
- 保留整页翻译快捷键 `Alt+A`、悬停单段快捷键 `Alt+P`、段末「译」按钮。
- 保留双击 Alt 固定别名与 R74 的重复键、静默窗、会话代防护。
- 静态契约增加反向锁：`page-translate.js` 禁止重新引入裸 Shift 别名。
- 集成用例把「Shift 翻译/撤销」改为「悬停合格段落后派发裸 Shift 不拦截、不翻译」。

## 落位

- `extension/page-translate.js`：移除分支并更新模块边界说明。
- `extension/options.html` / `README.md`：快捷键说明只保留双击 Alt 别名。
- `scripts/check-extension-modules.js`：R82 反向回归锁。
- `docs/product/design.md`：R72/R76 历史决策后追加更新注记。
- `docs/product/features/page-read-aloud.md`：段末「译」入口口径收敛。
- `../ops/tools/integration-suite/browser/run.js` + `matrix/magiclens.csv`：回归锁与矩阵说明。
- `extension/manifest.json`：`0.8.42` / `0.8.42-202612091704` 测试版。

## 验证

运行 `node --check`、`scripts/check-extension-modules.js`、`guard.py --repo magiclens`
与家族浏览器套件 `ml-shortcuts`。真机手工验收：聚焦输入框按 `Shift+S` 输出 `S`；
悬停段落 `Alt+P` 仍翻译/撤销；段末「译」仍可用；双击 Alt 仍开关整页。
