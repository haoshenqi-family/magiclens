# R80 正式版更新提醒 LLD

状态：已随 v0.8.41 正式发布（2026-12-03）

更新（2026-12-10）：R85 修复同日更新后重载扩展仍显示旧提醒的问题——缓存命中时校验
`result.current` 与当前 `version_name` 去时间戳后的值；不匹配则重新比较并覆写缓存。

## 目标

- 扩展被激活时检查 GitHub 最新正式版 Release，发现新版本时提醒用户下载。
- 同一自然日只检查一次；仅正式版触发提醒，测试版不提醒。

## 设计

- 触发点：`chrome.runtime.onStartup`、`chrome.runtime.onInstalled`、popup 打开。
- API：`GET https://api.github.com/repos/haoshenqi-family/magiclens/releases/latest`，超时 10s。
- 版本口径：latest tag 必须匹配 `vX.Y.Z`；当前版本取 `version_name.split('-')[0]`，两者按数字逐段比较。
- 节流：`chrome.storage.local.magiclens.updateCheck = {day, result}`；`day` 为 `YYYY-MM-DD`。命中当天且更新结果仍属于当前版本时不再出网，失败也记录当日。
- 提醒：`chrome.notifications.create`，`requireInteraction` 常驻；popup 再发 `ML_UPDATE_CHECK`，若被每日节流拦截但已有 result，则展示兜底提示。
- 点击：通知/提示打开 GitHub Releases 页面。

## 验收

- 当前版本低于 latest 正式版：通知出现，popup 出现可点击提示，storage 记录当天与 result。
- 当天再次激活/popup 请求：不再请求 GitHub。
- 当前版本等于/高于 latest：无提醒。
- latest 非纯 `X.Y.Z`：无提醒。

## 验证记录

- `node --check`：`background.js` / `popup.js` / `rpc.js` / `run.js` 全部通过。
- `scripts/check-extension-modules.js`：R80 契约段通过。
- 集成套件：新增 `ml-update-reminder`；`node browser/run.js --json` 全特性 **20/20 PASS**。
- `python3 tools/integration-suite/guard.py --repo magiclens`：矩阵 20 行，覆盖缺口 0。
- 手工 AC：见 `ac/manual-ac.md`，待用户在 Chrome 真机验收。
