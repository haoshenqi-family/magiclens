状态：开发中（0.8.45-202612231820 测试版，待真机验收）

# R86 LLD：设置页文案精简并加 GitHub 地址

## 背景

用户反馈设置页「账号」「与 magicbook 的关系」「更多设置」三块说明过长（账号 hint 三行、两个 about 块各三行），要求精简，并把项目地址收敛到一个 GitHub 链接。

## 决策

- **账号 hint 压成一句**：登录入口 + 令牌自动保存 + 显示账号名 + 注册引导。删掉「后端固定走公网域名 moon-well.haoshenqi.top，内外网均可使用」——属实现细节，由 L2/L3 承载，不是设置页用户需要的信息。
- **「与 magicbook 的关系」压成两短句**（同一 Authentik 账号 / 同一 moon-well 后端 / 数据互通），删除「区别只在使用场景：magicbook 读你书架里的电子书，MagicLens 把你正在浏览的整个网页当作你的书」长句；该块末尾挂 **GitHub 仓库 · 使用说明** 链接 `https://github.com/haoshenqi-family/magiclens`，完整功能表与安装说明在 README。
- **「更多设置」只留一句**：「详细设置在 magicbook 的阅读设置页管理，与插件共用同一份数据」，删除「本页只保留最常用的开关…改完难度档位，新开或刷新网页…即按新等级生效」的过程性描述与底部 hint。
- **顺带修正**：阅读设置链接仍是旧域 `magicbook.haoyuhang.top`（已 301 到 `magicbook.haoshenqi.top`），改为现域直连，省一次跳转。

## 落位

- `extension/options.html`：三块文案与链接；`options.js` 零改动（该页无对应逻辑，选择器与登录流程均未动）。
- `extension/manifest.json`：`0.8.45` / `0.8.45-202612231820` 测试版。
- `docs/project/iterations/1.0/plan.md`：MAGICLENS-21 工作项。

## 验证

纯静态文案，无逻辑改动，因此**不新增/修改集成用例**——`ml-options-login-settings` 断言的登录状态文本、`autoTranslate`/`ballEnabled` 落盘、域名管理与连接测试全部未受影响。

闸门：`node --check extension/options.js`、`scripts/check-extension-modules.js`、`scripts/check-ball-visibility.js`、`scripts/check-selection-ai.js`、`guard.py --repo magiclens`（矩阵 20 行覆盖缺口 0）。

## 边界

- 只改设置页可见文案与链接，不动登录流程、默认值、存储键、权限。
- `README.md` 的「与 magicbook 的关系」保持原样：用户文档允许详细，设置页要精简，两处定位不同。
- 不发布正式版；正式发布待用户确认。
