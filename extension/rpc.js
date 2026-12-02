/* MagicLens 统一 RPC 门面（R46，架构评审 L1 / X1 本仓部分）：
 * content.js / highlight.js / chat.js 三份消息封装此前语义各异——
 * content {ok,error}+失效退役、highlight 吞错返 null+失效 teardown、
 * chat Promise {ok,error,status}+失效换文案——传输与失效分类各自手抄，
 * 口径靠注释对齐（R16/R24 类漂移的温床）。
 *
 * 本文件只统一「传输 + 失效分类 + 退役钩子」：
 *  - send(msg, onResult)：同步抛与回调 lastError 两路过同一失效分类器；
 *  - onInvalidated(fn)：失效时依次通知退役钩子（content=retireOrphan、
 *    highlight=teardown；chat 经调用方文案分支），注册侧各自保留副作用；
 *  - 调用方薄包装保留各自返回契约（{ok,error} / null / Promise），互不迁就；
 *  - 消息类型常量集中（MSG），新增消息一律从表取，禁止裸字符串扩散。
 *
 * 挂载：content script 三件套经 manifest 注入（common.js 之后）；background
 * 经 importScripts（service worker 无 window，统一 globalThis 挂载）。
 */
(() => {
  const g = typeof window !== 'undefined' ? window : globalThis;
  if (g.__magicLensRpc) return;

  const hooks = new Set();
  const isInvalidated = (m) => /invalidated|disposed/i.test(String(m || ''));
  const onInvalidated = (fn) => hooks.add(fn);
  const notifyInvalidated = () => hooks.forEach((fn) => { try { fn(); } catch { /* 钩子异常不阻断彼此 */ } });

  /** 统一发送：onResult(resp, err)——err 非空时 resp 为 null。
   * 失效（Extension context invalidated / disposed）：先触发全部退役钩子，
   * 再以 (null, 原文) 回调——调用方薄包装决定是否还需要回 UI。 */
  function send(msg, onResult) {
    try {
      if (!chrome.runtime || !chrome.runtime.id) throw new Error('Extension context invalidated');
      chrome.runtime.sendMessage(msg, (resp) => {
        const lastErr = chrome.runtime.lastError;
        if (lastErr) {
          const m = String((lastErr && lastErr.message) || lastErr);
          if (isInvalidated(m)) notifyInvalidated();
          return onResult(null, m);
        }
        onResult(resp || null, null);
      });
    } catch (e) {
      const m = String((e && e.message) || e);
      if (isInvalidated(m)) notifyInvalidated();
      onResult(null, m);
    }
  }

  /** 消息类型注册表（接收端 background 的 case 与发送端共用同一表）。 */
  const MSG = Object.freeze({
    ML_ANALYZE: 'ml:analyze',
    ML_API: 'ml:api',
    ML_AUTH: 'ml:auth',
    ML_DETAIL: 'ml:detail',
    // R66 划词发音：单词真人词库音四级链路（IndexedDB 缓存 → 词典直连 → moon-well
    // 词典代理），SW 统一取字节回传，content 用 Web Audio 解码播放（对宿主页 CSP 免疫）
    ML_DICT_SPEAK: 'ml:dict-speak',
    ML_FAMILIAR: 'ml:familiar',
    ML_HL_RESCAN: 'ml:hl-rescan',
    ML_HL_TOGGLE: 'ml:hl-toggle',
    ML_LOGIN: 'ml:login',
    ML_LOGIN_OK: 'ml:login-ok',
    ML_LOGOUT: 'ml:logout',
    ML_MARK: 'ml:mark',
    ML_OPENSELECTION: 'ml:openSelection',
    ML_OPENOPTIONS: 'ml:openOptions',
    // R80 正式版更新提醒：popup 请求 SW 立即跑一次「当日检查」（仍受每日节流锁）。
    ML_UPDATE_CHECK: 'ml:update-check',
    // R75 网页正文朗读：右键菜单 → background 转发给当前标签页的 page-speak.js。
    // PARAGRAPH 带 selectionText（选中文本优先），TOGGLE 为整页连播开/停。
    ML_READ_PARAGRAPH: 'ml:read-paragraph',
    ML_READ_TOGGLE: 'ml:read-toggle',
    // R67 段落整页翻译：popup→tab 的开/关切换（悬浮球直调 window 钩子不走此消息）
    ML_PT_TOGGLE: 'ml:pt-toggle',
    // R53 伴读语音：START/STOP/CANCEL 是 content→SW；GO/DONE 是 SW→offscreen 文档的
    // 内部转发。Why 分两套：content 的 runtime.sendMessage 会广播到全部扩展上下文
    //（含 offscreen），offscreen 只认自己那两个类型、其余不回话，避免抢占响应通道。
    ML_REC_CANCEL: 'ml:rec-cancel',
    ML_REC_DONE: 'ml:rec-done',
    ML_REC_GO: 'ml:rec-go',
    ML_REC_START: 'ml:rec-start',
    ML_REC_STOP: 'ml:rec-stop',
    ML_REGISTER: 'ml:register',
    // R59 滚动复习（对齐 magicbook R285/R289）：队列=SRS 到期词、详情批量=只读缓存。
    // Why 专设两条而不是走 ML_API 白名单：ML_API 只收 POST 且面向 chat 面板域，
    // 复习队列是 GET、详情批量语义独立——各自一条消息，与 ML_MARK/ML_DETAIL 同构。
    ML_REVIEW_QUEUE: 'ml:review-queue',
    ML_REVIEW_DETAIL_BATCH: 'ml:review-detail-batch',
    ML_SELECTION: 'ml:selection',
    ML_SETTINGS: 'ml:settings',
    ML_TRANSLATE: 'ml:translate',
    // R67 段落整页翻译：批量段落翻译端点（moon-well /vocabulary/reading/translate-batch，
    // Result<List<String>> 顺序数组、""=该段失败）。Why 专设消息不走 ML_API 白名单：
    // 白名单是 chat 面板域的 POST 代理，批量翻译语义独立且超时口径不同（60s），
    // 与 ML_REVIEW_QUEUE 同构——各自一条消息
    ML_TRANSLATE_BATCH: 'ml:translate-batch',
    ML_TTS_SPEAK: 'ml:tts-speak',
  });

  g.__magicLensRpc = { send, onInvalidated, isInvalidated, MSG };
})();
