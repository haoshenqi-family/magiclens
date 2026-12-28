状态：开发中（0.8.46-202612241108 测试版，待真机验收）

# R87 LLD：设置页改为左侧标签分栏

## 背景

R86 精简文案后，设置页仍是单列平铺：账号、划词翻译、快捷键、常驻入口、域名管理混在一页，用户反馈「还是太乱了」，要求左侧标签分栏、每页只放一类设置，最后一页是说明性文档。

## 决策

- **六标签**：账号 / 划词与翻译 / 快捷键 / 常驻入口 / 域名管理 / 说明（按「先登录后配置」的使用顺序排）。
- **不新建多页面**：仍是同一个 `options.html` + 同一份 DOM，标签切换只翻 `hidden`。
  Why：各渲染函数（登录态、域名列表、快捷键录制器）都挂在 `chrome.storage.onChanged` 上，拆成多个 html 会让同一份 storage 出现多个写入端与重复订阅，反而引入双写漂移；单 DOM 翻显隐时 `options.js` 已有 id 接线与渲染路径零改动。
- **默认开「账号」**：新用户第一诉求是登录；首次安装引导卡（`#ballAsk`）留在标签区之外、页首，不受默认标签影响。
- **说明页合并原三块**：「与 magicbook 的关系」「更多设置（阅读设置直达）」「文档与反馈（GitHub）」+ 新增「隐私」一段（令牌存 `chrome.storage.sync`、页面内容按需上送）——说明性内容集中一处，不再散落在配置页之间。
- **A11y 最小面**：`role=tablist/tab/tabpanel` + `aria-controls`/`aria-labelledby`/`aria-selected`，键盘 Tab 可达；不做方向键循环（原生 button 已够，焦点管理多于收益）。
- **窄窗口降级**：`@media (max-width: 620px)` 下侧栏变顶部横向换行排布，避免小窗口两侧挤压。

## 落位

- `extension/options.html`：`.layout/.tabs/.panel` 结构与样式，控件 id 全部保留（`loginStatus`/`autoTranslate`/`scPage`/`scPara`/`scRead`/`ballEnabled`/`domainInput`/`domainList`/`buddyConfigBtn` 等）。
- `extension/options.js`：新增 `showTab()` 与六个标签的点击接线（约 20 行），其余逻辑零改动。
- `extension/manifest.json`：`0.8.46` / `0.8.46-202612241108` 测试版。
- `../ops/tools/integration-suite/browser/run.js`：`ml-options-login-settings` 增标签断言（默认只开账号、切快捷键/说明只翻对应面板）。
- `../ops/tools/integration-suite/matrix/magiclens.csv`：该行 note 追加 R87 口径。

## 验证

`node --check extension/options.js`、`scripts/check-extension-modules.js`（R71 段仍断言快捷键元素在册）、`scripts/check-ball-visibility.js`（R70 锁 B：`buddyConfigBtn` 与 `__magicLensSiteOrigin` 仍在）、`scripts/check-selection-ai.js`、`guard.py --repo magiclens`；浏览器套件 `ml-options-login-settings` 在 CI/真机侧执行。

## 边界

- 只改设置页版式与文案分布，不动任何存储键、默认值、登录流程与消息协议。
- 隐藏面板里的控件仍可被脚本点击（E2E 用 `evaluate` 直接 click），既有断言口径不变。
- 标签选择不持久化：每次打开回到「账号」——设置页不是工作区，记住上次标签价值低。
- 不发布正式版；正式发布待用户确认。
