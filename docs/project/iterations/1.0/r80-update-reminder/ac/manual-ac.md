# R80 手工验收清单

1. 重新加载扩展后，当天首次打开 popup：出现 GitHub latest 请求；若 latest 高于当前版本，popup 显示「有新正式版 vX.Y.Z」。
2. 关闭并再次打开 popup：仍显示提示，但不再新增 GitHub latest 请求。
3. 点击 popup 提示：打开 GitHub Releases 页面。
4. 系统通知路径：清除 `chrome.storage.local` 的 `magiclens.updateCheck` 后重启浏览器/重载扩展，若 latest 高于当前版本，出现系统通知；点击通知打开 Releases。
5. 测试版/平级/低版本：将 mock latest 分别设为 `v0.8.41-202611301010`、`v0.8.41`、`v0.8.40`，均不显示更新提示。
6. R85 同日更新缓存：缓存 `{day: 当天, result: {current: 旧版本, latest: 更高版本}}` 后重载扩展，当日必须重新比较；当前版本仍低于 latest 时改显新 latest 与当前版本；当前版本已等于 latest 时提示消失，缓存 `result` 变为 `null`。
