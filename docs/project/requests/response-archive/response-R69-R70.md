## 2026-11-15（R69：悬浮球气泡功能逐项配置——registry 单源 + 守卫双锁）

**对 R69 的回应**：用户指令「buddy 整页翻译 回顾等气泡功能都要能在悬浮球那里配置。
代码层面写清楚，避免下次再犯」——清 R54 头注释登记的「可配置性 LLD 遗留」。
配置入口用户拍板：设置页「悬浮球」区块。

- **交付（0.8.30-202611152156 测试版）**：
  - `common.js`：`__magicLensBallActions` 注册表（frozen 纯数据 {id,icon,label,cfgKey} ×6，
    单源——ball.js 渲染、options.js 配置 UI、守卫对账三方共读；数据进 common 的 Why：
    options 页不加载 ball.js，表须可独立求值）+ `__magicLensDefaults` 新增
    `bubbleChat/bubbleHighlight/bubblePageTranslate/bubbleLearning/bubbleLibrary/bubbleMe/ballReview`
    七布尔键，**默认全 true=升级零变化**。
  - `ball.js`：ACTIONS 改注册表驱动 + RUNS 按 id 映射；`build(cfg)` 过滤气泡；
    配置变更**即时生效**（onChanged 盯全部视觉键 → visualSignature 判重 →
    remove+build+applySavedPosition 整体重建，token 等非视觉键不触发）；
    FAB 本体点击跟随配置（chat 开→抽屉 / 关→第一个启用气泡 / 全关→ML_OPENOPTIONS
    开设置页）；滚动复习词卡 `ballReview` 门控（关=不 initReview、零队列请求，
    与暂停/收起独立）；`openBubbles()` 零气泡早退（bubbles-open 兼管复习卡让位）。
  - `options.html/js`：「悬浮球」区块循环注册表自动渲染逐气泡开关 + 词卡开关，
    storage 为唯一事实源（onChanged 跨页同步）。
  - **守卫双锁（check-ball-visibility.js）**：锁 A=registry cfgKey ↔ defaults
    bubble* 键双向覆盖（ballReview 非气泡单独断言）；锁 B=ball.js 禁私挂字面量
    ACTIONS + RUNS 按注册表 id 全覆盖 + options.js 必须引用注册表——
    「新增气泡绕过配置面」从纪律变成挂门禁的结构性约束。
- **验证**：node --check 全过；三守卫全绿（双锁输出 `6 actions two-way locked`）；
  套件同任务内同步（matrix/magiclens.csv +1 ml-ball-bubbles=17 行、run.js 新用例、
  e2e_bridge +1）：`guard.py` 三向全绿、浏览器全特性回归 **17/17**（含并行 R68 的
  ml-control-selection）、runner magiclens **20/20**。
- **文档四问**：L1 README 悬浮球行补逐项开关说明；L2 design.md 追加决策 21；
  LLD 落 `iterations/1.0/r69-ball-bubbles-config/lld.md`（含并行 R68 版本漂移插曲：
  本条语义化 +1 落 0.8.30）。
- **手工 AC（待真机验收）**：设置页逐项开关即时生效（已打开页 hover 立即少一项）；
  全关点球本体落设置页；词卡关闭消失、恢复复活；升级用户默认全开零变化。
- **PingCode**：idea 未建，待用户令补建（R66-R68 同口径，本条先台账承载）。

**台账总结**：`requests.md` 第 69 条由 `claim.sh` 占号即 push（`c2555c4`）、详情已回填；
response.md 现 10 节未超窗口。冲突记录：无撞号；占号时 R68 已被并行会话占用（划词链路
加固），本条顺延 69，版本顺延 0.8.30。

## 2026-11-15（R70：悬浮球配置切 buddy 页服务端真值——三仓接力收官）

**对 R70 的回应**：用户对 R69 纠偏「还是不行啊」+ buddy 页截图——真意是与 magicbook buddy 页
**同一份服务端配置**。三仓接力：moon-well R260（白名单+3）→ magicbook R294（薄代理+懒迁移
+配置面）→ 本仓只读消费。

- **交付（0.8.31-202611152331 测试版）**：
  - `background.js` ML_API 白名单 +`/buddy/quick-actions`（buddy 域全 POST 约定）。
  - `ball.js`：**缓存先行+服务端校正**——storage.local `magiclens.ballQuickActions` 先行
    渲染（首屏零等待），启动即 fetch，回包落缓存、visualSignature 变化才重建，失败静默
    保留缓存；`stored=true` 按 `selected ∩ registry` **服务端顺序**渲染、词卡=selected 含
    `'review'`；`stored=false`/无缓存=注册表全量（升级零变化）；FAB fallback 链不变。
  - `common.js`：R69 本地键（bubble*×6+ballReview）删除（单一真值不留影子开关）；
    registry 去 cfgKey（id=服务端白名单 id）；`options.js` 开关区换「打开 magicbook 伙伴页
    配置」直达按钮。
  - **守卫双锁升级**：锁 A=跨仓断言 registry id ⊆ moon-well BuddyService.QUICK_ACTION_IDS
    （家族两仓同层文本解析，缺失/漂移即挂）；锁 B 增补「options 不得再引用 registry」。
- **验证**：node --check 全过；三守卫全绿（`6 actions ⊆ moon-well whitelist (10)`）；
  套件 mock `/buddy/quick-actions`（t.qa 注入）+ ml-ball-bubbles 四段 reload 断言 +
  matrix note 更新——guard.py 三向全绿、浏览器全特性 **17/17**、runner magiclens **20/20**。
- **踩坑（详见 LLD §3）**：moon-well client 回包是 response.text（magicbook 侧首版字符串当
  dict 全 502）；守卫 `registry.size` 应为 `length`；E2E 词卡探针——reviewLoad 每次激活只发
  一次、请求计数差有竞态 → 改词卡 DOM 渲染直证。
- **文档四问**：L1 README 悬浮球行改「伙伴页统一配置」口径；L2 design.md 追加决策 22；
  L3 LLD 落 `iterations/1.0/r70-server-ball-config/lld.md`；台账 requests.md 70 回填。
- **手工 AC（待真机，依赖 moon-well/magicbook dev 部署）**：buddy 页勾掉「整页翻译」保存 →
  扩展球刷新后无 🌐；勾「回顾」→ 词卡现；从未保存账号全量默认；宿主球不渲染扩展项气泡；
  断网用缓存。
- **PingCode**：idea 未建，待用户令补建（R66-R69 同口径）。

**台账总结**：`requests.md` 第 70 条由 `claim.sh` 占号即 push（`688207f`）；response.md 现
11 节——超窗口 1 节，最旧 R54 节原样搬入 `response-archive/response-R54.md` 并登记索引，
压回 10 节。冲突记录：无撞号。
