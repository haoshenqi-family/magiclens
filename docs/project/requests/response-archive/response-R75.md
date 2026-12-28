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

