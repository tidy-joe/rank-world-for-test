// 矩阵之下 · BYOK（学生自带 API Key）AI 伴学与自动记忆提炼模块
// 特点：
//   1) 100% 纯前端直连（学生自己的 Key 仅保存在本机 localStorage，绝不走开发者中转，导出存档时也不会泄露 Key）
//   2) 内置「让你的 AI 帮我配 Key」引导提示词 + 一键粘贴智能解析配置
//   3) 流式答疑（防剧透/全解双模式）+ 对话结束自动结构化抽 Memory（ADD/UPDATE/REINFORCE/NOOP）+ 一键生成个人学习画像诊断
window.LinalgAITutor = (function () {
  const CONFIG_STORAGE_KEY = "linalg_ai_byok_v1";

  const PRESETS = [
    {
      id: "zhipu",
      name: "智谱 BigModel（🆓 有免费额度）",
      shortName: "智谱 GLM",
      baseUrl: "https://open.bigmodel.cn/api/paas/v4",
      model: "glm-4-flash",
      keyHint: "在 open.bigmodel.cn 登录后点击右上角「API Keys」新建复制",
      note: "glm-4-flash 长期提供免费额度，最适合零成本跑通全部 AI 记忆功能。"
    },
    {
      id: "deepseek",
      name: "DeepSeek 官方（⚡ 数学强 · 极便宜）",
      shortName: "DeepSeek",
      baseUrl: "https://api.deepseek.com/v1",
      model: "deepseek-chat",
      keyHint: "在 platform.deepseek.com 创建 API Key（充 1~5 元够用整个学期）",
      note: "数学推理与中文讲解质量极高，单次答疑+提炼记忆仅几厘钱。"
    },
    {
      id: "siliconflow",
      name: "硅基流动 SiliconFlow（🎁 送额度）",
      shortName: "硅基流动",
      baseUrl: "https://api.siliconflow.cn/v1",
      model: "Qwen/Qwen2.5-7B-Instruct",
      keyHint: "在 cloud.siliconflow.cn 注册赠送额度，部分 7B 模型长期免费",
      note: "支持自由切换 Qwen2.5-7B（免费）或 deepseek-ai/DeepSeek-V3。"
    },
    {
      id: "dashscope",
      name: "阿里通义千问 DashScope",
      shortName: "通义千问",
      baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      model: "qwen-turbo",
      keyHint: "在阿里云百炼平台获取 API-KEY（OpenAI 兼容模式）",
      note: "国内直连速度快，qwen-turbo 价格极低。"
    },
    {
      id: "openrouter",
      name: "OpenRouter（多模型聚合）",
      shortName: "OpenRouter",
      baseUrl: "https://openrouter.ai/api/v1",
      model: "deepseek/deepseek-chat",
      keyHint: "在 openrouter.ai/keys 生成 sk-or-... Key",
      note: "适合习惯统一切换 Gemini / Claude / DeepSeek 的同学。"
    },
    {
      id: "ollama",
      name: "本地 Ollama（🔒 零费用完全离线）",
      shortName: "本地 Ollama",
      baseUrl: "http://localhost:11434/v1",
      model: "qwen2.5:7b",
      keyHint: "本地模型无需真实 Key，填 ollama 即可（需开启 OLLAMA_ORIGINS=*）",
      note: "电脑装了 Ollama 即可完全免费离线运行。"
    },
    {
      id: "custom",
      name: "自定义 OpenAI 兼容接口",
      shortName: "自定义",
      baseUrl: "",
      model: "",
      keyHint: "填写任意兼容 /chat/completions 的服务地址、Key 与模型名",
      note: "支持中转站、校园代理或自建网关。"
    }
  ];

  const PRESET_MAP = Object.fromEntries(PRESETS.map(p => [p.id, p]));

  // 「交给 AI Agent / Harness 或普通聊天 AI 的代办配置操作手册」
  const SETUP_ASSISTANT_PROMPT = [
    "【《矩阵之下 / 分析之下》BYOK AI 接口配置 · Agent / AI 代办操作手册】",
    "目标：帮我给当前纯前端数学学习网页（线性代数与数学分析通用同一个 Key）配置我自己的 OpenAI 兼容 API（仅存本机浏览器 localStorage[\"linalg_ai_byok_v1\"]，不经过任何第三方中转）。",
    "",
    "请先根据你当前具备的权限，按对应路径执行：",
    "",
    "### 路径 A：如果你是有本地终端 / 环境变量 / 浏览器工具权限的 AI Agent / Harness（优先执行！）",
    "1. **优先从本地环境变量读取已有的 API Key**（避免让我重复去官网建 Key），按顺序检查：",
    "   - DEEPSEEK_API_KEY → Base URL: https://api.deepseek.com/v1 · Model: deepseek-chat",
    "   - ZHIPU_API_KEY / BIGMODEL_API_KEY → Base URL: https://open.bigmodel.cn/api/paas/v4 · Model: glm-4-flash",
    "   - SILICONFLOW_API_KEY → Base URL: https://api.siliconflow.cn/v1 · Model: Qwen/Qwen2.5-7B-Instruct",
    "   - DASHSCOPE_API_KEY → Base URL: https://dashscope.aliyuncs.com/compatible-mode/v1 · Model: qwen-turbo",
    "   - OPENROUTER_API_KEY → Base URL: https://openrouter.ai/api/v1 · Model: deepseek/deepseek-chat",
    "   - OPENAI_API_KEY（配合 OPENAI_BASE_URL），或检测本机 Ollama (http://localhost:11434/v1)",
    "2. **读到本地 Key 后，安全完成注入（切勿把完整明文 Key 发到公开群/日志/截图）**：",
    "   - 若你能直接操作当前浏览器页面：直接写入 localStorage[\"linalg_ai_byok_v1\"] = JSON.stringify({ provider, baseUrl, apiKey, model, socraticDefault: true }) 并刷新，或填入弹窗控件 #aiCfgBaseUrl / #aiCfgApiKey / #aiCfgModel 后点击 #aiCfgTestBtn 和 #aiCfgSaveBtn；",
    "   - 若你只有本地终端权限：在本地脚本里直接读取环境变量并写入系统剪贴板（Windows PowerShell 用 Set-Clipboard，macOS 用 pbcopy）为下方 3 行格式（无需在对话里打印完整 Key），然后提示我直接回网页点「✨ 智能填入」粘贴即可。",
    "3. 若本地环境变量尚无任何 Key，再走路径 B；等我建好新 Key 后，顺手帮我写入本机用户环境变量（如 DEEPSEEK_API_KEY），以后所有 Agent/工具可直接复用。",
    "",
    "### 路径 B：如果你是纯聊天 AI（或本机尚未配置过 Key）",
    "1. 推荐 1 个对大学生最简单、支持浏览器直连的平台：智谱 BigModel（glm-4-flash 有免费额度）、DeepSeek（deepseek-chat 充 1~5 元用一学期）或硅基流动；",
    "2. **⚠️ 务必提前提醒「平台只完整显示一次 Key」规则**：",
    "   - DeepSeek / 智谱等平台的完整 Key 只在「创建成功」弹窗里显示一次；关掉弹窗后列表里只剩脱敏串（如 sk-****abcd），脱敏串无法使用！",
    "   - 若当时忘复制只看到 sk-****abcd：直接在平台 API keys 页面删除旧 Key（立即失效且不扣费）→ 重新创建 → **不要关弹窗，立刻复制整串完整 Key** → 粘贴到网页保存（刷新后仍在即表示已自动存好），顺手留存到本地环境变量或密码管理器。",
    "3. 在回复末尾严格输出下面 3 行格式，方便我粘贴回网页「✨ 智能填入」：",
    "",
    "BASE_URL: https://...",
    "API_KEY: sk-替换为你刚刚复制的完整Key",
    "MODEL: 模型名称"
  ].join("\n");

  const MASKED_KEY_HINT =
    "检测到你粘贴的是平台脱敏后的隐藏 Key（如 sk-****abcd）或占位符，无法使用！DeepSeek/智谱等平台只在「创建成功」弹窗里完整显示一次 Key：请到平台删除旧 Key → 重新创建 → 关闭弹窗前立刻复制整串完整 Key 再粘贴（若有本地 Agent，也可直接从环境变量读取）。";

  function isMaskedApiKey(key) {
    const k = String(key || "").trim();
    if (!k) return false;
    return /\*{2,}|•{2,}|●{2,}|\.{3,}|xxxx|占位|完整Key|这里|your[_-]?api/i.test(k);
  }

  const DEFAULT_CONFIG = {
    provider: "zhipu",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    apiKey: "",
    model: "glm-4-flash",
    autoExtract: true,
    socraticDefault: true,
    lastTestedOk: false,
    lastTestedAt: 0
  };

  function loadConfig() {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_CONFIG };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_CONFIG, ...(parsed || {}) };
    } catch {
      return { ...DEFAULT_CONFIG };
    }
  }

  function saveConfig(cfg) {
    const merged = { ...loadConfig(), ...(cfg || {}) };
    merged.baseUrl = String(merged.baseUrl || "").trim();
    merged.apiKey = String(merged.apiKey || "").trim();
    merged.model = String(merged.model || "").trim();
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(merged));
    } catch {}
    return merged;
  }

  function clearConfig() {
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {}
    return { ...DEFAULT_CONFIG };
  }

  function isConfigured(cfg) {
    const c = cfg || loadConfig();
    if (!c.baseUrl || !c.model) return false;
    if (c.provider === "ollama" || /^http:\/\/(localhost|127\.0\.0\.1)/i.test(c.baseUrl)) return true;
    return !!c.apiKey && c.apiKey.length >= 8 && !isMaskedApiKey(c.apiKey);
  }

  function getStatusLabel(cfg) {
    const c = cfg || loadConfig();
    if (!isConfigured(c)) return { ready: false, text: "未配置 Key（仅导出模式）" };
    const p = PRESET_MAP[c.provider];
    const pName = p ? p.shortName : "自定义";
    return { ready: true, text: `${pName} · ${c.model}` };
  }

  // 智能解析学生从豆包/DeepSeek/微信贴进来的一段配置文本
  function parsePastedConfig(rawText) {
    const text = String(rawText || "").trim();
    if (!text) return null;
    const result = {};

    // 1) 尝试 JSON
    if (text.startsWith("{") && text.endsWith("}")) {
      try {
        const obj = JSON.parse(text);
        if (obj.baseUrl || obj.base_url || obj.BASE_URL) result.baseUrl = String(obj.baseUrl || obj.base_url || obj.BASE_URL).trim();
        if (obj.apiKey || obj.api_key || obj.API_KEY) result.apiKey = String(obj.apiKey || obj.api_key || obj.API_KEY).trim();
        if (obj.model || obj.MODEL) result.model = String(obj.model || obj.MODEL).trim();
      } catch {}
    }

    // 2) 键值行正则提取
    if (!result.baseUrl) {
      const m = text.match(/(?:BASE_?URL|API_?BASE|ENDPOINT|接口地址|地址)\s*[:=：]\s*[`"']?(https?:\/\/[^\s`"']+)/i)
        || text.match(/(https?:\/\/(?:api\.deepseek\.com|open\.bigmodel\.cn|api\.siliconflow\.cn|dashscope\.aliyuncs\.com|openrouter\.ai|localhost:\d+|127\.0\.0\.1:\d+|[^\s`"']+\/v\d[^\s`"']*))/i);
      if (m) result.baseUrl = m[1].replace(/[，。,;；]+$/, "");
    }
    if (!result.apiKey) {
      const lineM = text.match(/(?:API_?KEY|OPENAI_API_KEY|KEY|密钥)\s*[:=：]\s*[`"']?([^\s`"'\n]+)[`"']?/i)
        || text.match(/\b(sk-[^\s`"'\n]{6,})\b/);
      if (lineM) {
        const candidate = lineM[1].trim();
        if (isMaskedApiKey(candidate)) {
          result.maskedKeyDetected = true;
        } else if (/^[A-Za-z0-9._\-]{12,}$/.test(candidate)) {
          result.apiKey = candidate;
        }
      }
    } else if (isMaskedApiKey(result.apiKey)) {
      delete result.apiKey;
      result.maskedKeyDetected = true;
    }
    if (!result.model) {
      const m = text.match(/(?:MODEL|模型名|模型)\s*[:=：]\s*[`"']?([A-Za-z0-9._\-/:]{3,})[`"']?/i);
      if (m && !/模型名称/.test(m[1])) result.model = m[1].trim();
    }

    // 自动匹配厂商预设
    if (result.baseUrl) {
      const lower = result.baseUrl.toLowerCase();
      if (lower.includes("bigmodel.cn")) result.provider = "zhipu";
      else if (lower.includes("deepseek.com")) result.provider = "deepseek";
      else if (lower.includes("siliconflow")) result.provider = "siliconflow";
      else if (lower.includes("dashscope.aliyuncs")) result.provider = "dashscope";
      else if (lower.includes("openrouter.ai")) result.provider = "openrouter";
      else if (lower.includes("localhost:11434") || lower.includes("127.0.0.1:11434")) result.provider = "ollama";
      else result.provider = "custom";
    }

    return Object.keys(result).length ? result : null;
  }

  function resolveEndpoint(baseUrl) {
    let url = String(baseUrl || "").trim().replace(/\/+$/, "");
    if (!url) return "";
    if (/\/chat\/completions$/i.test(url)) return url;
    return `${url}/chat/completions`;
  }

  function formatApiError(status, rawBody, cfg) {
    let serverMsg = "";
    try {
      const j = JSON.parse(rawBody);
      serverMsg = (j.error && (j.error.message || j.error.code)) || j.message || "";
    } catch {
      serverMsg = String(rawBody || "").slice(0, 140);
    }
    if (status === 401) return `API Key 认证失败（401）：请检查 Key 是否复制完整或已过期。${serverMsg ? "（" + serverMsg + "）" : ""}`;
    if (status === 402) return `账户余额不足（402）：请充值或切换有免费额度的智谱 glm-4-flash。${serverMsg ? "（" + serverMsg + "）" : ""}`;
    if (status === 404) return `接口地址或模型名不存在（404）：请核对 Base URL 与模型名「${cfg.model}」。${serverMsg ? "（" + serverMsg + "）" : ""}`;
    if (status === 429) return `请求过于频繁或触发限流（429）：请稍等几秒再试。${serverMsg ? "（" + serverMsg + "）" : ""}`;
    return `接口返回错误（HTTP ${status}）：${serverMsg || "请检查配置或网络"}`;
  }

  // 核心 OpenAI 兼容请求封装（支持 SSE 流式 + 思考过程 reasoning_content + 自动回退非流式）
  async function callChatCompletion({ config, messages, stream = false, temperature = 0.4, maxTokens = 0, onDelta = null, onReasoning = null, signal = null }) {
    const cfg = config || loadConfig();
    const endpoint = resolveEndpoint(cfg.baseUrl);
    if (!endpoint) throw new Error("请先在「AI 接口设置」中填写 Base URL 与模型名。");

    const headers = { "Content-Type": "application/json" };
    if (cfg.apiKey) headers["Authorization"] = `Bearer ${cfg.apiKey}`;
    if (/openrouter\.ai/i.test(endpoint)) {
      headers["HTTP-Referer"] = location.href || "http://localhost";
      headers["X-Title"] = "Under the Matrix";
    }

    const body = {
      model: cfg.model,
      messages,
      temperature,
      stream: !!stream
    };
    if (maxTokens && maxTokens > 0) {
      body.max_tokens = maxTokens;
    }

    let resp;
    try {
      resp = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal
      });
    } catch (err) {
      if (err && err.name === "AbortError") throw err;
      throw new Error(
        "网络请求被拦截或无法连接（可能是跨域 CORS 限制、断网或本地 Ollama 未允许跨域）。建议优先使用智谱 BigModel / DeepSeek / 硅基流动。"
      );
    }

    if (!resp.ok) {
      const txt = await resp.text().catch(() => "");
      throw new Error(formatApiError(resp.status, txt, cfg));
    }

    const ctype = (resp.headers.get("content-type") || "").toLowerCase();
    if (!stream || !resp.body || !ctype.includes("text/event-stream")) {
      const json = await resp.json();
      const msg = json && json.choices && json.choices[0] && json.choices[0].message;
      const reasoning = (msg && msg.reasoning_content) || "";
      const content = (msg && msg.content) || "";
      if (onReasoning && reasoning) onReasoning(reasoning, reasoning);
      if (onDelta && content) onDelta(content, content);
      return content;
    }

    // 流式读取 SSE（同时支持思考模型 reasoning_content）
    const reader = resp.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";
    let full = "";
    let fullReasoning = "";
    let finishReason = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || "";

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || !line.startsWith("data:")) continue;
        const dataStr = line.slice(5).trim();
        if (dataStr === "[DONE]") continue;
        try {
          const parsed = JSON.parse(dataStr);
          const choice = parsed && parsed.choices && parsed.choices[0];
          if (choice && choice.finish_reason) finishReason = choice.finish_reason;
          const delta = choice && choice.delta;
          const rPiece = delta && typeof delta.reasoning_content === "string" ? delta.reasoning_content : "";
          if (rPiece) {
            fullReasoning += rPiece;
            if (onReasoning) onReasoning(rPiece, fullReasoning);
          }
          const piece = delta && typeof delta.content === "string" ? delta.content : "";
          if (piece) {
            full += piece;
            if (onDelta) onDelta(piece, full);
          }
        } catch {}
      }
    }

    if (finishReason === "length") {
      full += "\n\n> ⚠️ 本次回复已达最大输出长度被截断：可直接发「继续」接着写，或在「🎭 定制提示词」中调大最大输出。";
      if (onDelta) onDelta("", full);
    }

    return full;
  }

  async function testConnection(customCfg) {
    const cfg = customCfg || loadConfig();
    const reply = await callChatCompletion({
      config: cfg,
      messages: [
        { role: "system", content: "你是连接测试助手，只需简短回复 OK。" },
        { role: "user", content: "请回复 OK" }
      ],
      stream: false,
      temperature: 0,
      maxTokens: 16
    });
    saveConfig({ ...cfg, lastTestedOk: true, lastTestedAt: Date.now() });
    return reply;
  }

  // ==================== 业务 1：AI 学习伴侣单题对话（支持纯净/教师/拓展三模式 + 三视图/用户自定义提示词 + 可控上下文） ====================
  function buildTutorSystemPrompt(appState, ctx, opts = {}) {
    const MEM = window.LearningMemory;
    const store = MEM ? MEM.ensureStore(appState) : null;
    const subject = (opts && opts.subject) || (ctx && ctx.subject) || (store && store.subject) || "linalg";
    const env = MEM && MEM.getSubjectEnv
      ? MEM.getSubjectEnv(subject)
      : { subject: "linalg", subjectName: "线性代数", appTitle: "矩阵之下", TAGS: window.LINALG_TAGS };
    const TAGS = env.TAGS;
    const comp = (store && store.companion) || (MEM ? MEM.createDefaultCompanion(subject) : {});
    const ctxOpts = comp.contextOptions || {};
    const clean = MEM ? MEM.cleanMathText : s => String(s || "");

    const mode = ["pure", "teacher", "expand"].includes(opts.mode) ? opts.mode : "teacher";

    // 🫧 纯净模式：只给最精简的题目信息，不灌注任何人设、自述、视图、防剧透、历史记忆或排版套话！
    if (mode === "pure") {
      if (!ctx || !ctx.prompt) return "";
      const pureLines = [`题目：${clean(ctx.prompt)}`];
      if (Array.isArray(ctx.options) && ctx.options.length) {
        pureLines.push("选项：");
        ctx.options.forEach((o, i) => {
          pureLines.push(`${String.fromCharCode(65 + i)}. ${clean(o)}`);
        });
      }
      return pureLines.join("\n");
    }

    const viewKind = ["ladder", "exam", "review"].includes(opts.viewKind)
      ? opts.viewKind
      : ((ctx && ctx.viewKind) || (ctx && ctx.source === "exam" ? "exam" : "ladder"));
    const spoilerFree = !!opts.spoilerFree;

    const parts = [];

    // 1. 伴侣基础人设 + 用户自述提示词
    if (comp.personaPrompt && comp.personaPrompt.trim()) {
      parts.push(comp.personaPrompt.trim());
    }
    if (comp.selfPrompt && comp.selfPrompt.trim()) {
      parts.push(`【关于我（学生自述）】\n${comp.selfPrompt.trim()}`);
    } else if (store && store.profile) {
      parts.push(`学生目标：${store.profile.goal || "线代学习"}；偏好：${store.profile.preferredStyle || ""}`);
    }

    // 2. 当前视图提示词（三视图：天梯 / 整卷 / 错题记忆库）
    const viewPrompt = comp.viewPrompts && comp.viewPrompts[viewKind];
    if (viewPrompt && viewPrompt.trim()) {
      parts.push("");
      parts.push(viewPrompt.trim());
    }

    // 3. 当前对话模式提示词（教师模式 vs 拓展模式）
    const modePrompt = comp.modePrompts && comp.modePrompts[mode];
    if (modePrompt && modePrompt.trim()) {
      parts.push("");
      parts.push(modePrompt.trim());
    }

    // 4. 当前题目上下文（按用户开关精准控制注入量，避免过度灌注）
    if (ctx && ctx.prompt) {
      parts.push("");
      parts.push("【当前题目】");
      if (ctx.title) parts.push(`来源：${ctx.title}`);
      parts.push(`题干：${clean(ctx.prompt)}`);
      if (Array.isArray(ctx.options) && ctx.options.length) {
        parts.push("选项：" + ctx.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${clean(o)}`).join(" | "));
      }
      if (ctxOpts.injectAnswerRef !== false) {
        if (ctx.answerSummary) parts.push(`参考答案：${clean(ctx.answerSummary)}`);
        if (ctx.explanation) parts.push(`参考解析：${clean(ctx.explanation).slice(0, 1200)}`);
      }
      const kpNames = (ctx.kpIds || []).map(k => (TAGS ? TAGS.getKpName(k) : k)).filter(Boolean);
      const patNames = (ctx.patternTags || []).map(p => (TAGS && TAGS.getPatternInfo(p) ? TAGS.getPatternInfo(p).name : p)).filter(Boolean);
      if (kpNames.length) parts.push(`考点：${kpNames.join("、")}${patNames.length ? " | 套路：" + patNames.join("、") : ""}`);

      if (ctxOpts.injectWrongChoice !== false) {
        const wc = store && ctx.qid ? store.signals.wrongChoices[ctx.qid] : null;
        if (ctx.userWrongChoice || (wc && wc.pickedText)) {
          parts.push(`学生错选：${ctx.userWrongChoice || wc.pickedText}`);
        }
        if (ctx.scratchpad && String(ctx.scratchpad).trim()) {
          parts.push(`学生草稿：${String(ctx.scratchpad).trim().slice(0, 1200)}`);
        }
      }
    }

    // 5. 同题型历史错题注入（仅基于用户真实做错过的同类型题，可开关）
    if (ctxOpts.injectMemories !== false && MEM && ctx && typeof MEM.recallSimilarMistakes === "function") {
      const sim = MEM.recallSimilarMistakes(appState, ctx, { limit: 3, subject: store.subject });
      if (sim.items.length) {
        parts.push("");
        parts.push(`【学生曾做错过的同类型题（${sim.typeLabel} · 共 ${sim.totalMatched} 道）】`);
        sim.items.forEach((it, i) => {
          parts.push(`${i + 1}. [${it.title}] ${clean(it.prompt).slice(0, 120)}`);
        });
      }
    }

    // 6. 防剧透微调（去掉强制多标题套话，让回复更自然精简）
    if (spoilerFree && mode === "teacher") {
      parts.push("");
      parts.push("【防剧透】学生尚未提交答案，若未要求直接给答案，先用 2~3 句点破关键第一步即可。");
    }

    return parts.join("\n");
  }

  async function streamTutorReply(appState, ctx, historyMessages, opts = {}) {
    const MEM = window.LearningMemory;
    const store = MEM ? MEM.ensureStore(appState) : null;
    const ctxOpts = (store && store.companion && store.companion.contextOptions) || {};
    const mode = ["pure", "teacher", "expand"].includes(opts.mode) ? opts.mode : "teacher";
    const rawHist = ctxOpts.historyLimit != null ? Number(ctxOpts.historyLimit) : 60;
    // 0 或 >= 120 表示不限条数（发送本题全部历史对话）
    const unlimitedHistory = rawHist <= 0 || rawHist >= 120;
    const historyLimit = unlimitedHistory ? 0 : Math.max(10, Math.min(120, rawHist));
    const rawMaxTok = (mode === "expand" || mode === "pure")
      ? Number(ctxOpts.maxTokensExpand)
      : Number(ctxOpts.maxTokensTeacher);
    // 0 或未设置 = 不限制 max_tokens，交由模型原生上限（与网页版一致）
    const maxTokens = rawMaxTok > 0 ? Math.max(1000, Math.min(131072, rawMaxTok)) : 0;

    const sys = buildTutorSystemPrompt(appState, ctx, opts);
    const validHistory = (historyMessages || [])
      .filter(m => m && (m.role === "user" || m.role === "assistant") && m.content);
    const trimmedHistory = (unlimitedHistory ? validHistory : validHistory.slice(-historyLimit))
      .map(m => ({ role: m.role, content: m.content }));

    const apiMessages = sys ? [{ role: "system", content: sys }, ...trimmedHistory] : trimmedHistory;

    return callChatCompletion({
      messages: apiMessages,
      stream: true,
      temperature: mode === "expand" ? 0.65 : (mode === "pure" ? 0.5 : 0.4),
      maxTokens,
      onDelta: opts.onDelta,
      onReasoning: opts.onReasoning,
      signal: opts.signal
    });
  }

  // ==================== 业务 2：对话自动提炼结构化 Memory（ADD/UPDATE/REINFORCE/NOOP） ====================
  function parseStrictJson(rawText) {
    const text = String(rawText || "").trim();
    if (!text) return null;
    const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1].trim() : text;
    try {
      return JSON.parse(candidate);
    } catch {
      const start = candidate.indexOf("{");
      const end = candidate.lastIndexOf("}");
      if (start !== -1 && end > start) {
        try {
          return JSON.parse(candidate.slice(start, end + 1));
        } catch {}
      }
    }
    return null;
  }

  async function extractMemoriesFromThread(appState, ctx, historyMessages) {
    const MEM = window.LearningMemory;
    const store = MEM.ensureStore(appState);
    const env = MEM.getSubjectEnv ? MEM.getSubjectEnv(store.subject) : { subjectName: "线性代数", TAGS: window.LINALG_TAGS };
    const TAGS = env.TAGS;

    // 找出同考点下的已有活跃记忆，供模型决定 ADD / UPDATE / REINFORCE / NOOP
    const existing = MEM.recallForQuestion(
      appState,
      { qid: ctx.qid, kpIds: ctx.kpIds, patternTags: ctx.patternTags },
      { limit: 6 }
    ).items.map(r => ({
      id: r.memory.id,
      type: r.memory.type,
      summary: r.memory.summary,
      reinforceCount: r.memory.reinforceCount || 1
    }));

    const kpList = (ctx.kpIds || []).map(k => `${k}(${TAGS ? TAGS.getKpName(k) : k})`).join(", ");
    const patList = (ctx.patternTags || []).map(p => `${p}(${TAGS && TAGS.getPatternInfo(p) ? TAGS.getPatternInfo(p).name : p})`).join(", ");

    const transcript = (historyMessages || [])
      .slice(-20)
      .map(m => `${m.role === "user" ? "学生" : "AI"}：${String(m.content || "").slice(0, 1200)}`)
      .join("\n\n");

    const prompt = [
      `你是学习记忆整合引擎（Memory Consolidator）。请分析下面一段学生与 AI 讨论${env.subjectName}题目的对话，将真正值得长期保留的认知短板、避坑口诀或顿悟直觉提炼为结构化 Memory JSON。`,
      "",
      `当前题目标签：kpIds=[${kpList}]，patternTags=[${patList}]`,
      `已有同考点历史记忆：${JSON.stringify(existing)}`,
      "",
      "【对话记录】",
      transcript,
      "",
      "【整合规则】",
      "1. 只提取高价值、可复用到“未来同类题”的记忆（最多 2 条）；如果是纯闲聊或毫无新认知，operations 返回空数组 []。",
      "2. 若学生再次犯了已有历史记忆里完全相同的错，使用 action=\"REINFORCE\" 并填入对应的 targetId。",
      "3. 若这次对话修正或深化了某条已有记忆的表述，使用 action=\"UPDATE\" 并填 targetId 与新的更精准 summary。",
      "4. 若是新暴露的坑点或新顿悟口诀，使用 action=\"ADD\"，targetId 留空。",
      "5. 每条 summary 必须极度精炼（18~42字，下次遇到同类题一眼能看懂，严禁写废话套话）。",
      "6. type 仅限：pitfall（避坑/误区）、aha（顿悟/直觉类比）、strategy（解题速杀策略）。",
      "7. errorType 仅限：concept / transform / boundary / steps / calc / other。",
      "",
      "请只输出严格合法的 JSON，不要输出任何额外说明文字：",
      '{',
      '  "threadSummary": "一句话概括本次答疑解决的核心卡点（<=45字）",',
      '  "operations": [',
      '    {',
      '      "action": "ADD",',
      '      "targetId": "",',
      '      "type": "pitfall",',
      '      "errorType": "steps",',
      '      "summary": "一句35字内高密度避坑或顿悟记忆",',
      '      "detail": "可选一句简短补充或反例"',
      '    }',
      '  ]',
      '}'
    ].join("\n");

    const raw = await callChatCompletion({
      messages: [
        { role: "system", content: "你只输出严格合法的 JSON 对象，不加任何解释或 Markdown 废话。" },
        { role: "user", content: prompt }
      ],
      stream: false,
      temperature: 0.2,
      maxTokens: 0
    });

    const parsed = parseStrictJson(raw);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("AI 返回的记忆 JSON 格式异常，请重试或手动钉选其中一条回答。");
    }

    const applied = MEM.applyConsolidationResult(appState, ctx, parsed);
    return {
      threadSummary: parsed.threadSummary || "",
      applied,
      raw: parsed
    };
  }

  // ==================== 业务 3：AI 代劳画个人学习画像 & 考前突击诊断报告 ====================
  async function generateLearnerDiagnosis(appState) {
    const MEM = window.LearningMemory;
    const store = MEM.ensureStore(appState);
    const env = MEM.getSubjectEnv ? MEM.getSubjectEnv(store.subject) : { subjectName: "线性代数" };
    const packet = MEM.buildMemoryPacketMarkdown(appState, {
      includeMistakes: true,
      includeThreads: true,
      includePromptFooter: false
    });

    const comp = store.companion || {};
    const reviewHint = (comp.viewPrompts && comp.viewPrompts.review) || "";
    const selfHint = comp.selfPrompt || "";

    const prompt = [
      `你是${comp.name || "大肥鱼"}（资深${env.subjectName}期末备考学习伴侣）。请阅读下方这份学生的《${env.subjectName}》学习记忆档案（含客观刷题/错题统计 + 主观 AI 问答 Memory），直接代劳为他生成一份高信噪比的「个人学习画像与考前复盘诊断报告」。`,
      selfHint ? `学生自述偏好：${selfHint}` : "",
      reviewHint ? `复盘视角要求：${reviewHint}` : "",
      "",
      packet,
      "",
      "请只输出严格合法的 JSON（不要有任何前后说明），结构如下：",
      "{",
      '  "headline": "一句话精准画像定位（25字内，直指核心特点与最大短板）",',
      '  "overview": "2~3 句总体学情评价（实事求是，有数据支撑）",',
      '  "strengths": ["已显露的 1~3 个相对优势板块或好习惯"],',
      '  "rootCauses": [',
      '    { "title": "跨题共性失分根因（12字内）", "severity": "high", "evidence": "结合具体考点/错题/记忆说明证据", "fix": "一句下次做题立刻能执行的纠偏口令" }',
      "  ],",
      '  "sprintPlan": [',
      '    { "step": "优先级 1", "focus": "核心考点或套路", "action": "具体去练哪类题/过哪张公式卡" }',
      "  ],",
      '  "customDrills": [',
      '    { "prompt": "针对他最痛的坑出 1 道 1 分钟自测小题（判断/概念/速算）", "hint": "防剧透 1 句提示", "answer": "简明答案与避坑解析" }',
      "  ]",
      "}"
    ].join("\n");

    const raw = await callChatCompletion({
      messages: [
        { role: "system", content: "你是严谨的数学学习诊断分析师，只输出严格合法的 JSON 对象。" },
        { role: "user", content: prompt }
      ],
      stream: false,
      temperature: 0.35,
      maxTokens: 0
    });

    const parsed = parseStrictJson(raw);
    if (!parsed || !parsed.headline) {
      throw new Error("AI 返回的画像报告 JSON 解析失败，请再试一次。");
    }

    const diagnosis = {
      generatedAt: Date.now(),
      model: loadConfig().model,
      headline: String(parsed.headline || ""),
      overview: String(parsed.overview || ""),
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths.slice(0, 4) : [],
      rootCauses: Array.isArray(parsed.rootCauses) ? parsed.rootCauses.slice(0, 4) : [],
      sprintPlan: Array.isArray(parsed.sprintPlan) ? parsed.sprintPlan.slice(0, 4) : [],
      customDrills: Array.isArray(parsed.customDrills) ? parsed.customDrills.slice(0, 3) : []
    };

    store.profile.aiDiagnosis = diagnosis;
    store.profile.updatedAt = Date.now();
    return diagnosis;
  }

  return {
    PRESETS,
    PRESET_MAP,
    SETUP_ASSISTANT_PROMPT,
    MASKED_KEY_HINT,
    isMaskedApiKey,
    loadConfig,
    saveConfig,
    clearConfig,
    isConfigured,
    getStatusLabel,
    parsePastedConfig,
    testConnection,
    buildTutorSystemPrompt,
    streamTutorReply,
    extractMemoriesFromThread,
    generateLearnerDiagnosis
  };
})();
