# 正式版更新提醒

## 功能

- 浏览器启动或扩展安装/更新激活 service worker 时，检查 GitHub `releases/latest`。
- 同一自然日只检查一次；即使请求失败，也记录当日，避免反复出网。
- 同日缓存会校验其所属版本；扩展更新后重新比较，已更新到最新版时旧提醒立即消失。
- 只比较纯 `X.Y.Z` 正式版；`X.Y.Z-YYYYMMDDHHmm` 测试版、草稿、预发布、异常 tag 都不提醒。
- 发现更高正式版时发送 Chrome 系统通知；popup 打开时会兜底显示同样提示。
- 点击系统通知或 popup 提示，打开 GitHub Releases 页面。

## 实现边界

- 检查逻辑在 `background.js`，GitHub API 超时 10 秒。
- 检查结果存 `chrome.storage.local`：`magiclens.updateCheck = {day, result}`。
- 通知点击不会自动更新扩展；用户仍需下载 zip 并在 `chrome://extensions` 重载。
