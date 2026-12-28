状态：已随 **v0.8.43** 正式发布（2026-12-09，GitHub Release + zip）

# R83 LLD：翻译段落默认快捷键改为 Alt+C

## 背景

R82 去掉裸 Shift 悬停别名后，翻译段落只剩 `Alt+P` 与段末「译」。用户反馈 `Alt+P`
在键盘右半区、距离远不好按，且误按成 `⌘R` 会刷新页面，要求换到左半区且不与浏览器、
操作系统快捷键冲突。候选比较：

| 键位 | 结论 |
| --- | --- |
| `Alt+R` | 否：贴近 `⌘R`，误按即刷新页面 |
| `Alt+T` | 否：Windows 应用菜单助记键，浏览器/系统层有冲突风险 |
| `Alt+G` | 可用但语义弱，不如 C 直观 |
| `Alt+C` | **选定**：左手位；误按成 `⌘C` 只是复制，无破坏性；Windows Chrome 无默认绑定 |

用户拍板「`Alt+C` 吧 更好记」。

## 决策

- `shortcutParagraph` 默认值 `Alt+KeyC`（`extension/common.js` 单点 + `page-translate.js`
  兜底默认同步改）。
- 不迁移已保存键位：`chrome.storage.sync.get(defaults)` 只在键不存在时用新默认值，
  老用户自录的 `Alt+P` 等键位继续生效（尊重自定义，不做静默改写）。
- `Alt+A` 整页翻译、`Alt+S` 朗读、双击 Alt 别名均不变。
- 反向回归锁：集成用例在正向断言前先派发旧 `Alt+P`，必须零请求零译文块。
- 历史文档只追加更新注记，不改写 R71/R72/R76/R78 当时的键位记录。

## 落位

- `extension/common.js`：默认键位与注释。
- `extension/page-translate.js`：兜底默认值、模块注释、双击判定示例注释。
- `extension/page-speak.js`：段末「译」资格闸注释。
- `extension/options.html`：快捷键说明补默认 `Alt+C`。
- `extension/manifest.json`：`0.8.43` / `0.8.43-202612091724` 测试版。
- `scripts/check-extension-modules.js`：默认值断言改为 `Alt+KeyC`。
- `README.md`、`docs/product/features/page-read-aloud.md`：入口文案。
- `docs/product/design.md`：§23.1、§25 追加 R83 更新注记。
- `../ops/tools/integration-suite/browser/run.js`：用例改 `KeyC` + 旧 `Alt+P` 反向锁。
- `../ops/tools/integration-suite/matrix/magiclens.csv`：`ml-shortcuts` / `ml-read-aloud` 行。

## 验证

`node --check`、`scripts/check-extension-modules.js`、`guard.py --repo magiclens`、
浏览器套件 `ml-shortcuts` 与全特性回归。反向验证：用主检出旧扩展（默认仍 `Alt+P`）跑
新用例应因「旧默认 Alt+P 不得再触发」断言 FAIL，证明回归锁有效。

## 边界

- 仅改默认值；已存 storage 的自定义键位不被覆盖。
- 编辑态输入框、域名禁用站、iframe 聚焦等既有守卫不变。
- 不发布正式版；正式发布待用户确认。
