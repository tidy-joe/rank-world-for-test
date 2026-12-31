// 矩阵之下 / 分析之下 · AI 记忆库 / BYOK 配置 / 大肥鱼伴学抽屉 / 防剧透同类记忆跳出 UI 控制器
// 多学科统一调度：支持线性代数（linalg）与数学分析（mathan）共享弹窗与 BYOK Key，记忆与存档完全隔离
window.LinalgMemoryUI = (function () {
  const hosts = {};
  let activeSubject = "linalg";
  let host = null;
  let sharedEventsBound = false;

  const DEFAULT_DOM_IDS = {
    linalg: {
      hubBodyId: "memoryHubBody",
      hubStatsId: "memoryHubStatsBar",
      hubTabsId: "memoryHubTabs",
      hubConfigBtnId: "memHubConfigBtn",
      hubCompanionBtnId: "memHubCompanionBtn",
      hubGenProfileBtnId: "memHubGenProfileBtn",
      sideCfgBtnId: "openAiConfigSideBtn",
      sideCompBtnId: "openAiCompanionSideBtn",
      mobAiBtnId: "linalgMobAiBtn",
      navBadgeId: "navNotesCount",
      lessonRecallId: "lessonMemoryRecall",
      hasExams: true
    },
    mathan: {
      hubBodyId: "maMemoryHubBody",
      hubStatsId: "maMemoryHubStatsBar",
      hubTabsId: "maMemoryHubTabs",
      hubConfigBtnId: "maMemHubConfigBtn",
      hubCompanionBtnId: "maMemHubCompanionBtn",
      hubGenProfileBtnId: "maMemHubGenProfileBtn",
      sideCfgBtnId: "maOpenAiConfigSideBtn",
      sideCompBtnId: "maOpenAiCompanionSideBtn",
      mobAiBtnId: "mathanMobAiBtn",
      navBadgeId: "maNavNotesCount",
      lessonRecallId: "maLessonMemoryRecall",
      hasExams: true
    }
  };

  // 状态
  let activeHubTab = "mistakes_map"; // "mistakes_map" | "threads" | "profile" | "packet"
  let memStatusFilter = "active"; // "active" | "all" | "mastered"
  let memTypeFilter = "all";      // "all" | "pitfall" | "aha" | "strategy"
  let memSearchQuery = "";
  let packetSelectedGroups = new Set(); // 空集表示全部板块
  let packetOpts = { includeMistakes: true, includeThreads: true, includePromptFooter: true };

  // AI 学习伴侣答疑抽屉上下文
  let tutorCtx = null;
  let tutorMode = "teacher"; // "pure" | "teacher"（只关注题） | "expand"（拓展更多知识点）
  let tutorViewKind = "ladder"; // "ladder" | "exam" | "review"
  let tutorSpoilerFree = true;
  let tutorFullscreen = false;
  let tutorShowQuestion = true;
  let tutorAbortCtrl = null;
  let tutorIsStreaming = false;
  let tutorIsExtracting = false;
  let diagnosisLoading = false;

  // 伴侣定制弹窗临时草稿（切换三视图 Tab 时暂存）
  let compActiveViewTab = "ladder";
  let compViewDraft = { ladder: "", exam: "", review: "" };

  // 记忆编辑弹窗上下文
  let editingMemoryId = null;
  let editingMemoryPrefillQid = "";

  const PURE_QUICK_PROMPTS = [
    { label: "📝 讲解这道题", text: "请详细讲解这道题的思路和解答过程。" },
    { label: "💡 有更快的解法吗", text: "这道题有没有更简洁、直觉更强的解法？" },
    { label: "🔍 为什么选这个答案", text: "请帮我逐项分析正确与错误的原因。" },
    { label: "🌐 延伸相关概念", text: "请围绕这道题背后的数学概念做一些深入拓展。" }
  ];

  const TEACHER_QUICK_PROMPTS = [
    { label: "💡 第一步怎么破题", text: "我卡在第一步不知道从哪下手，请紧扣本题只点破突破口思路。" },
    { label: "🔍 拆解易错坑点", text: "请结合我刚才的错选或常见误区，拆解这道题最容易掉进什么坑。" },
    { label: "⚠️ 考场规范步骤", text: "请直接给出本题考场规范得分步骤，并标注哪一步最容易被扣分。" },
    { label: "🧪 出一道同型快检", text: "请针对这道题的同款考法，给我出 1 道 1 分钟就能检验真懂假懂的小题（先别给答案）。" }
  ];

  const EXPAND_QUICK_PROMPTS_BY_SUBJECT = {
    linalg: [
      { label: "🌐 拓展背后的定理体系", text: "请以这道题为切入点，帮我梳理它背后的核心定理体系与等价结论网络。" },
      { label: "📐 几何直觉与工程/AI 意义", text: "这道题对应的概念在几何空间里长什么样？在机器学习、信号处理或工程中有什么实际意义？" },
      { label: "🔀 考场还有哪些常见变式", text: "围绕这个考点，期末或考研常怎么改条件出变式题、压轴题？请对比讲透。" },
      { label: "🔗 与前后章节怎么串联", text: "请帮我把这道题的知识点和线性代数前后章节（如秩、方程组、特征值、二次型）串联成一张脉络。" }
    ],
    mathan: [
      { label: "🌐 拓展背后的定理体系", text: "请以这道题为切入点，帮我梳理它背后的核心定理体系、成立前提与经典反例。" },
      { label: "📐 几何/分析直觉与物理意义", text: "这道题对应的概念在函数图像、曲线曲面或物理/工程中有什么直观意义？" },
      { label: "🔀 考场还有哪些常见变式", text: "围绕这个考点，期末或考研常怎么改条件设陷阱出变式题、证明压轴题？请对比讲透。" },
      { label: "🔗 与前后章节怎么串联", text: "请帮我把这道题的知识点和数学分析前后章节（如极限、中值定理、微积分、多元分析与级数）串联成一张脉络。" }
    ]
  };

  const VIEW_LABELS_BY_SUBJECT = {
    linalg: {
      ladder: "🗺️ 天梯视图",
      exam: "📝 整卷视图",
      review: "🧠 错题记忆视图"
    },
    mathan: {
      ladder: "🗺️ 天梯视图",
      exam: "🎓 备考专项视图",
      review: "🧠 错题记忆视图"
    }
  };

  function getViewLabel(viewKind, subj) {
    const map = VIEW_LABELS_BY_SUBJECT[subj || activeSubject] || VIEW_LABELS_BY_SUBJECT.linalg;
    return map[viewKind] || map.ladder;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const p = n => String(n).padStart(2, "0");
    const md = `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    return d.getFullYear() === new Date().getFullYear() ? md : `${d.getFullYear()}-${md}`;
  }

  function formatInlineMd(rawEscaped) {
    let s = rawEscaped
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
    if (window.MathRender && typeof window.MathRender.format === "function") {
      s = s
        .replace(/([A-Za-z0-9)])\^T\b/g, "$1ᵀ")
        .replace(/([A-Za-z0-9)])\^(-1|\{-1\})/g, "$1⁻¹")
        .replace(/([A-Za-z0-9)])\^\*/g, "$1*")
        .replace(/([A-Za-z0-9)])\^\{([^{}]{1,8})\}/g, "$1<sup>$2</sup>")
        .replace(/([A-Za-z0-9)])\^([A-Za-z0-9]{1,3})\b/g, "$1<sup>$2</sup>");
    }
    return s;
  }

  function renderRichReply(text) {
    const src = String(text || "");
    const MR = window.MathRender;
    const hasLatex = !!(MR && typeof MR.renderLatexInline === "function" && typeof MR.renderLatexDisplay === "function");

    const blockTokens = [];
    const inlineTokens = [];
    const pushBlock = html => {
      const idx = blockTokens.length;
      blockTokens.push(html);
      return `\n@@BLOCKTOKEN_${idx}@@\n`;
    };
    const pushInline = html => {
      const idx = inlineTokens.length;
      inlineTokens.push(html);
      return `@@INLINETOKEN_${idx}@@`;
    };

    // 1. 提取围栏代码块（最高优先级，内部不做公式或 Markdown 替换）
    let work = src.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code) =>
      pushBlock(`<pre class="tutor-code-block">${esc(code.trimEnd())}</pre>`)
    );

    // 2. 提取块级 LaTeX：$$...$$ 与 \[...\]
    if (hasLatex) {
      work = work.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => pushBlock(MR.renderLatexDisplay(expr)));
      work = work.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => pushBlock(MR.renderLatexDisplay(expr)));

      // 3. 提取行内 LaTeX：\(...\) 与 $...$（避开反斜杠转义 \$ 和代码反引号）
      work = work.replace(/\\\(([^\n]+?)\\\)/g, (_, expr) => pushInline(MR.renderLatexInline(expr)));
      work = work.replace(/(^|[^\\$])\$([^\n$]+?)\$(?!\$)/g, (m, pre, expr) => {
        if (!expr.trim()) return m;
        // 若看起来像中文 prose 中两个独立货币金额夹出的句子（如 "$100 买 $200"），跳过
        if (/^\s*\d+(?:\.\d+)?\s+[\u4e00-\u9fa5]/.test(expr)) return m;
        return pre + pushInline(MR.renderLatexInline(expr));
      });
    }

    const restoreInline = htmlStr => htmlStr.replace(/@@INLINETOKEN_(\d+)@@/g, (_, idx) => inlineTokens[Number(idx)] || "");

    const lines = work.split(/\r?\n/);
    const out = [];
    let inUl = false;
    let inOl = false;
    const closeLists = () => {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
    };

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      const bt = trimmed.match(/^@@BLOCKTOKEN_(\d+)@@$/);
      if (bt) {
        closeLists();
        out.push(blockTokens[Number(bt[1])] || "");
        continue;
      }
      if (!trimmed) {
        closeLists();
        out.push('<div class="tutor-para-gap"></div>');
        continue;
      }
      if (/^([-*_])\1{2,}$/.test(trimmed)) {
        closeLists();
        out.push('<hr class="tutor-md-hr" />');
        continue;
      }
      const h = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (h) {
        closeLists();
        out.push(`<div class="tutor-md-h h${h[1].length}">${restoreInline(formatInlineMd(esc(h[2])))}</div>`);
        continue;
      }
      const q = trimmed.match(/^>\s*(.+)$/);
      if (q) {
        closeLists();
        out.push(`<div class="tutor-md-quote">${restoreInline(formatInlineMd(esc(q[1])))}</div>`);
        continue;
      }
      const ul = trimmed.match(/^[-*•]\s+(.+)$/);
      if (ul) {
        if (inOl) { out.push("</ol>"); inOl = false; }
        if (!inUl) { out.push('<ul class="tutor-md-list">'); inUl = true; }
        out.push(`<li>${restoreInline(formatInlineMd(esc(ul[1])))}</li>`);
        continue;
      }
      const ol = trimmed.match(/^\d+[.)、]\s+(.+)$/);
      if (ol) {
        if (inUl) { out.push("</ul>"); inUl = false; }
        if (!inOl) { out.push('<ol class="tutor-md-list">'); inOl = true; }
        out.push(`<li>${restoreInline(formatInlineMd(esc(ol[1])))}</li>`);
        continue;
      }
      closeLists();
      out.push(`<p class="tutor-md-p">${restoreInline(formatInlineMd(esc(rawLine)))}</p>`);
    }
    closeLists();
    return out.join("");
  }

  function copyToClipboard(text, okMsg) {
    const onOk = () => {
      if (window.DuoSound) window.DuoSound.click();
      if (host && host.showToast) host.showToast(okMsg || "📋 已复制到剪贴板！");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onOk).catch(() => fallbackCopy(text, onOk));
    } else {
      fallbackCopy(text, onOk);
    }
  }

  function fallbackCopy(text, onOk) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      onOk();
    } catch {
      if (host && host.showToast) host.showToast("复制失败，请手动选中复制");
    }
  }

  function getHost(subj) {
    return (subj && hosts[subj]) || hosts[activeSubject] || host;
  }
  function setActiveHost(subj) {
    if (!subj || !hosts[subj]) return;
    if (activeSubject !== subj) {
      activeSubject = subj;
      host = hosts[subj];
      memSearchQuery = "";
      packetSelectedGroups.clear();
    } else {
      host = hosts[subj];
    }
  }
  function getMem() { return window.LearningMemory; }
  function getSubjectEnv(subj) {
    const MEM = getMem();
    const s = subj || activeSubject || "linalg";
    return MEM && MEM.getSubjectEnv ? MEM.getSubjectEnv(s) : { subject: "linalg", TAGS: window.LINALG_TAGS, KP: window.LINALG_KP_CATALOG };
  }
  function getTags(subj) { return getSubjectEnv(subj).TAGS; }
  function getKpCatalog(subj) { return getSubjectEnv(subj).KP; }
  function getTutor() { return window.LinalgAITutor; }
  function getState(subj) {
    const h = getHost(subj);
    return h ? h.getState() : null;
  }
  function saveAndSync(subj) {
    const h = getHost(subj);
    if (!h) return;
    h.saveState();
    syncAiStatusBadges();
    updateNavBadge(h.subject);
    if (h.onMemoryChanged) h.onMemoryChanged();
  }

  // ==================== 1. 导航徽章与 AI 接口连通状态指示 ====================
  function updateNavBadge(subj) {
    const targets = subj ? [getHost(subj)].filter(Boolean) : Object.values(hosts);
    const MEM = getMem();
    if (!MEM) return;
    targets.forEach(h => {
      const state = h.getState && h.getState();
      if (!state) return;
      const store = MEM.ensureStore(state, h.subject);
      const threadCount = Object.keys(store.threads || {}).length;
      const mistakeCount = (state.mistakes || []).length + (state.examMistakes || []).length;
      const total = threadCount || mistakeCount;
      const badge = document.getElementById(h.navBadgeId);
      if (badge) {
        badge.textContent = String(total);
        badge.classList.remove("hidden");
      }
    });
  }

  function syncAiStatusBadges() {
    const TUTOR = getTutor();
    if (!TUTOR) return;
    const st = TUTOR.getStatusLabel();

    Object.values(hosts).forEach(h => {
      const sideBtn = document.getElementById(h.sideCfgBtnId);
      if (sideBtn) {
        sideBtn.classList.toggle("is-ready", st.ready);
        const txtEl = sideBtn.querySelector(".ai-status-text");
        if (txtEl) txtEl.textContent = st.ready ? st.text : "配置我的 AI Key";
        const dotEl = sideBtn.querySelector(".ai-status-dot");
        if (dotEl) dotEl.className = `ai-status-dot ${st.ready ? "ready" : ""}`;
      }

      const hubBtn = document.getElementById(h.hubConfigBtnId);
      if (hubBtn) {
        hubBtn.innerHTML = st.ready
          ? `<span class="ai-status-dot ready"></span> ${esc(st.text)}`
          : `<span class="ai-status-dot"></span> ⚙️ 配置 AI Key`;
      }

      const mobBtn = document.getElementById(h.mobAiBtnId);
      if (mobBtn) {
        mobBtn.classList.toggle("is-ready", st.ready);
        mobBtn.title = st.ready ? `AI 已连：${st.text}（点击管理）` : "配置我的 AI Key";
      }
    });

    const tutorCfgBtn = document.getElementById("tutorConfigBtn");
    if (tutorCfgBtn) {
      tutorCfgBtn.innerHTML = st.ready ? `🟢 ${esc(st.text)}` : `⚙️ 配置 Key`;
    }
  }

  // ==================== 2. 防剧透轻量版「同类错题 Memory 跳出」 ====================
  function buildRecallCardHtml(recalls, opts = {}) {
    if (!recalls || !recalls.items || !recalls.items.length) return "";
    const expanded = !!opts.autoExpand;
    const isWrongTrigger = opts.triggerReason === "wrong";
    const idPrefix = opts.idPrefix || "recall";
    const total = recalls.totalMatched || recalls.items.length;
    const typeLabel = recalls.typeLabel || "同类型题";

    const headerLabel = isWrongTrigger
      ? `⚠️ 你之前做错过 ${total} 道同类型题【${esc(typeLabel)}】`
      : `⚠️ 你曾做错过 ${total} 道同类型题【${esc(typeLabel)}】`;

    const rowsHtml = recalls.items.map(it => {
      const cleanPrompt = (getMem() && getMem().cleanMathText ? getMem().cleanMathText(it.prompt || "") : String(it.prompt || "")).slice(0, 110);
      return `
        <div class="mem-recall-item type-pitfall">
          <div class="mem-recall-item-top">
            <span class="mem-type-badge">${it.source === "exam" ? "📝 整卷" : "🗺️ 天梯"} · ${esc(it.title)}</span>
            ${it.reason ? `<span class="mem-reason-pill exact">🎯 错因：${esc(it.reason)}</span>` : ""}
            ${it.noteText ? '<span class="mem-reason-pill exact">📝 有我的笔记</span>' : ""}
            ${it.hasThread ? '<span class="mem-reason-pill exact">💬 有 AI 对话</span>' : ""}
          </div>
          ${it.noteText ? `<div class="mem-recall-summary" style="color:#92400e;font-weight:700;margin-bottom:3px;">📝 我的标记：${esc(it.noteText)}</div>` : ""}
          <div class="mem-recall-summary">${esc(cleanPrompt)}${String(it.prompt || "").length > 110 ? "…" : ""}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="mem-recall-box ${expanded ? "is-open" : ""} ${isWrongTrigger ? "is-alert" : ""}" data-recall-box="${esc(idPrefix)}">
        <div class="mem-recall-bar" data-recall-toggle="${esc(idPrefix)}" role="button" tabindex="0">
          <span class="mem-recall-title">${headerLabel}</span>
          <span class="mem-recall-hint">${expanded ? "收起 ▴" : "点击查看同类错题（防剧透）▾"}</span>
        </div>
        <div class="mem-recall-body ${expanded ? "" : "hidden"}">
          ${rowsHtml}
          ${opts.showAskBtn ? `<div class="mem-recall-foot"><button type="button" class="btn-duo btn-blue btn-xs" data-recall-ask-ai="${esc(opts.askRef || "")}">🐳 结合同类错题问大肥鱼</button></div>` : ""}
        </div>
      </div>
    `;
  }

  function renderLessonRecall(question, tags, opts = {}) {
    const h = getHost(opts.subject);
    if (!h) return;
    const container = document.getElementById(h.lessonRecallId);
    if (!container) return;
    const state = h.getState();
    const MEM = getMem();
    if (!state || !MEM || !question || typeof MEM.recallSimilarMistakes !== "function") {
      container.classList.add("hidden");
      container.innerHTML = "";
      return;
    }

    const recalls = MEM.recallSimilarMistakes(state, {
      qid: question.id,
      prompt: question.prompt,
      kpIds: (tags && tags.kpIds) || [],
      primaryKpId: (tags && tags.primaryKpId) || ""
    }, { limit: 3, subject: h.subject });

    if (!recalls.items.length) {
      container.classList.add("hidden");
      container.innerHTML = "";
      return;
    }

    container.innerHTML = buildRecallCardHtml(recalls, {
      subject: h.subject,
      autoExpand: !!opts.autoExpand,
      triggerReason: opts.triggerReason || "",
      idPrefix: `${h.subject}-lesson-recall`,
      showAskBtn: true,
      askRef: question.id
    });
    container.classList.remove("hidden");

    const toggle = container.querySelector("[data-recall-toggle]");
    if (toggle) {
      toggle.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        const box = container.querySelector(".mem-recall-box");
        const body = container.querySelector(".mem-recall-body");
        const hint = container.querySelector(".mem-recall-hint");
        if (!box || !body) return;
        const willOpen = body.classList.contains("hidden");
        body.classList.toggle("hidden", !willOpen);
        box.classList.toggle("is-open", willOpen);
        if (hint) hint.textContent = willOpen ? "收起 ▴" : "点击查看同类错题（防剧透）▾";
      });
    }

    const askBtn = container.querySelector("[data-recall-ask-ai]");
    if (askBtn && h.openLessonTutor) {
      askBtn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(h.subject);
        h.openLessonTutor();
      });
    }
  }

  function renderExamItemRecallHtml(it, exam, opts = {}) {
    const subj = opts.subject || activeSubject || "linalg";
    const h = getHost(subj);
    const state = h ? h.getState() : null;
    const MEM = getMem();
    const env = getSubjectEnv(subj);
    if (!state || !MEM || !env.TAGS || !it || typeof MEM.recallSimilarMistakes !== "function") return "";
    const tags = MEM.resolveTagsForEnv(env, { source: "exam", examId: exam ? exam.id : "", ...it });
    const recalls = MEM.recallSimilarMistakes(state, { qid: it.id, prompt: it.prompt, ...tags }, { limit: 3, subject: subj });
    if (!recalls.items.length) return "";
    return buildRecallCardHtml(recalls, {
      subject: subj,
      autoExpand: !!opts.autoExpand,
      triggerReason: opts.triggerReason || "",
      idPrefix: `exam-recall-${it.id}`,
      showAskBtn: false
    });
  }

  function bindExamRecallToggles(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-recall-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        const box = btn.closest(".mem-recall-box");
        if (!box) return;
        const body = box.querySelector(".mem-recall-body");
        const hint = box.querySelector(".mem-recall-hint");
        const willOpen = body.classList.contains("hidden");
        body.classList.toggle("hidden", !willOpen);
        box.classList.toggle("is-open", willOpen);
        if (hint) hint.textContent = willOpen ? "收起 ▴" : "点击轻预览（防剧透）▾";
      });
    });
  }

  // 错题本 / 题库内联 AI 记忆摘要块（取代旧手写框）
  function renderInlineMemoryBlock(qid, kind, ref, subj) {
    const h = getHost(subj);
    const state = h ? h.getState() : null;
    const MEM = getMem();
    const TAGS = getTags(h ? h.subject : subj);
    if (!state || !MEM) return "";
    const mems = MEM.getQuestionMemories(state, qid);
    const thread = MEM.getThread(state, qid);
    const hasAny = mems.length > 0 || (thread && (thread.summary || (thread.messages && thread.messages.length)));
    const attr = kind === "ladder" ? `data-open-tutor-ladder="${esc(qid)}"` : `data-open-tutor-exam="${esc(ref)}"`;

    const memPills = mems.slice(0, 3).map(m => {
      const icon = m.type === "pitfall" ? "🚧" : m.type === "aha" ? "💡" : "🧭";
      const err = TAGS ? TAGS.getErrorTypeInfo(m.errorType).label : "";
      return `<div class="inline-mem-row ${m.status === "mastered" ? "is-mastered" : ""}">
        <span class="inline-mem-tag">${icon} ${esc(err)}</span>
        <span class="inline-mem-sum">${esc(m.summary)}</span>
      </div>`;
    }).join("");

    const threadLine = thread && thread.summary
      ? `<div class="inline-thread-sum">💬 对话摘要：${esc(thread.summary)}（${(thread.messages || []).length} 条消息）</div>`
      : (thread && thread.messages && thread.messages.length
        ? `<div class="inline-thread-sum">💬 已保存 ${thread.messages.length} 条 AI 答疑记录</div>`
        : "");

    return `
      <div class="mistake-note-box ${hasAny ? "has-note" : ""}">
        <div class="mistake-note-head">
          <span class="mistake-note-title">🧠 AI 记忆 & 答疑档案</span>
          <span class="mistake-note-meta">${hasAny ? `已沉淀 ${mems.length} 条记忆${thread ? ` · 更新于 ${fmtTime(thread.updatedAt)}` : ""}` : "卡壳时点右侧问大肥鱼，聊完自动沉淀 Memory"}</span>
          <button type="button" class="note-edit-btn ${hasAny ? "has-note" : ""}" ${attr}>${hasAny ? "🐳 继续追问 / 管理记忆" : "🐳 问大肥鱼 · 存记忆"}</button>
        </div>
        ${memPills ? `<div class="inline-mem-list">${memPills}</div>` : ""}
        ${threadLine}
      </div>
    `;
  }

  // ==================== 3. 「🧠 AI 记忆与学习画像」4-Tab 中枢视图 ====================
  function renderMemoryHub(subj) {
    const h = getHost(subj);
    if (!h) return;
    const body = document.getElementById(h.hubBodyId);
    const statsEl = document.getElementById(h.hubStatsId);
    if (!body) return;
    const state = h.getState();
    const MEM = getMem();
    if (!state || !MEM) return;

    const store = MEM.ensureStore(state, h.subject);
    const obj = MEM.computeObjectiveProfile(state);
    updateNavBadge(h.subject);
    syncAiStatusBadges();

    const totalMistakes = (state.mistakes || []).length + (state.examMistakes || []).length;
    if (statsEl) {
      statsEl.innerHTML = `
        <span class="pill red">🎯 累计错题 ${totalMistakes} 道</span>
        <span class="pill blue">💬 AI 对话档案 ${obj.threadCount} 份</span>
        <span class="pill">🧩 识别薄弱题型 ${obj.weakKps.length} 类</span>
      `;
    }

    // 更新 Tab 徽章
    const tabLabels = {
      mistakes_map: `🎯 错题题型分布 (${totalMistakes})`,
      threads: `💬 AI 对话集合 (${obj.threadCount})`,
      profile: `🩺 AI 学习画像`,
      packet: `📦 导出错题与对话集`
    };
    document.querySelectorAll(`#${h.hubTabsId} .exam-tab`).forEach(btn => {
      const t = btn.dataset.hubTab;
      if (t in tabLabels) btn.textContent = tabLabels[t];
      btn.classList.toggle("active", t === activeHubTab);
    });

    if (activeHubTab === "mistakes_map" || activeHubTab === "memories") renderHubMistakesMapTab(body, state, store, h);
    else if (activeHubTab === "threads") renderHubThreadsTab(body, state, store, h);
    else if (activeHubTab === "profile") renderHubProfileTab(body, state, store, obj, h);
    else if (activeHubTab === "packet") renderHubPacketTab(body, state, h);
  }

  // 按「知识点 × 题型」分组展示全部真实错题，替代随机 AI 提炼记忆
  function renderHubMistakesMapTab(body, state, store, h) {
    const subj = h.subject;
    const MEM = getMem();
    const env = getSubjectEnv(subj);
    const TAGS = env.TAGS;
    const qMap = env.QUESTIONS || {};
    const ladderIdx = {};
    Object.keys(qMap).forEach(lvId => {
      (qMap[lvId] || []).forEach(q => {
        if (q && q.id) ladderIdx[q.id] = { q, lvId };
      });
    });

    const groups = new Map();
    const addEntry = (item) => {
      const key = item.kpId || "other";
      const cur = groups.get(key) || { kpId: key, kpName: item.kpName || "未分类题型", items: [] };
      cur.items.push(item);
      groups.set(key, cur);
    };

    const notesMap = (state && state.questionNotes) || {};
    (state.mistakes || []).forEach(mid => {
      const hit = ladderIdx[mid];
      if (!hit) return;
      const t = MEM.resolveTagsForEnv(env, { source: "ladder", levelId: hit.lvId, ...hit.q });
      const kpId = t.primaryKpId || "other";
      addEntry({
        qid: mid,
        source: "ladder",
        title: `天梯 ${hit.lvId}`,
        prompt: hit.q.prompt || "",
        kpId,
        kpName: TAGS ? TAGS.getKpName(kpId) : kpId,
        noteText: (notesMap[mid] && String(notesMap[mid].text || "").trim()) || "",
        hasThread: !!(store.threads && store.threads[mid] && (store.threads[mid].messages || []).length)
      });
    });
    (state.examMistakes || []).forEach(m => {
      if (!m || !m.id) return;
      const t = MEM.resolveTagsForEnv(env, { source: "exam", examId: m.examId, prompt: m.prompt, tag: m.category });
      const kpId = t.primaryKpId || "other";
      addEntry({
        qid: m.id,
        source: "exam",
        title: `${m.examTitle || "大邮整卷"} · ${m.no || ""}`,
        prompt: m.prompt || "",
        kpId,
        kpName: TAGS ? TAGS.getKpName(kpId) : kpId,
        reason: m.reason && m.reason !== "主动标记错题" && m.reason !== "主动标记大题错题" ? String(m.reason).trim() : "",
        noteText: (notesMap[m.id] && String(notesMap[m.id].text || "").trim()) || "",
        hasThread: !!(store.threads && store.threads[m.id] && (store.threads[m.id].messages || []).length)
      });
    });

    const sortedGroups = Array.from(groups.values()).sort((a, b) => b.items.length - a.items.length);
    if (!sortedGroups.length) {
      body.innerHTML = `
        <div class="bank-card notes-empty">
          <div style="font-size:42px;margin-bottom:8px;">🎯</div>
          <h3>目前还没有错题记录</h3>
          <p style="color:var(--text-muted);margin-top:6px;line-height:1.65;">
            刷天梯或大邮真卷时，做错或手动标为错题的题目会按<strong>「知识点 + 题型」</strong>自动归档在这里；<br/>
            以后再遇到<strong>相同题型</strong>的题目时，顶部会自动轻提示你曾经做错过的同类错题（绝不剧透当前题）。
          </p>
        </div>
      `;
      return;
    }

    body.innerHTML = sortedGroups.map(g => `
      <div class="bank-card" style="margin-bottom:12px;">
        <div class="bank-card-top" style="margin-bottom:8px;">
          <div class="bank-pills">
            <span class="pill blue">🧩 ${esc(g.kpName)}</span>
            <span class="pill red">共做错 ${g.items.length} 道</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${g.items.map(it => `
            <div style="padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--bg-soft,#f8fafc);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div style="flex:1;min-width:220px;">
                <div style="font-size:12px;font-weight:800;color:var(--text-muted);margin-bottom:3px;">${it.source === "exam" ? "📝" : "🗺️"} ${esc(it.title)}${it.reason ? ` · 🎯 ${esc(it.reason)}` : ""}${it.noteText ? " · 📝 已记笔记" : ""}${it.hasThread ? " · 💬 已有对话" : ""}</div>
                ${it.noteText ? `<div style="font-size:13px;font-weight:700;color:#92400e;margin-bottom:3px;">📝 我的笔记：${esc(it.noteText)}</div>` : ""}
                <div style="font-size:13.5px;line-height:1.5;">${esc(MEM.cleanMathText(it.prompt || "").slice(0, 120))}${(it.prompt || "").length > 120 ? "…" : ""}</div>
              </div>
              <button type="button" class="btn-duo btn-blue btn-xs" data-mmap-ask="${esc(it.qid)}">${it.hasThread ? "💬 查看对话" : "🐳 问 AI"}</button>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");

    body.querySelectorAll("[data-mmap-ask]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        const qid = btn.dataset.mmapAsk;
        const fullCtx = (h && h.resolveQuestionContextById && h.resolveQuestionContextById(qid)) || (store.threads && store.threads[qid]);
        if (fullCtx) openTutorForQuestion(fullCtx, { spoilerFree: false, viewKind: "review", subject: subj });
      });
    });
  }

  function renderHubMemoriesTab(body, state, store, h) {
    const subj = h.subject;
    const TAGS = getTags(subj);
    const pfx = subj === "linalg" ? "" : "ma_";
    const searchPlaceholder = subj === "mathan"
      ? "🔍 搜索避坑口诀、考点或套路（如 泰勒 / 中值 / 格林 / 端点）..."
      : "🔍 搜索避坑口诀、考点或套路（如 施密特 / 伴随 / 含参）...";
    const q = (memSearchQuery || "").trim().toLowerCase();
    const allMems = [...store.memories].sort((a, b) => {
      if ((a.status === "mastered") !== (b.status === "mastered")) {
        return a.status === "mastered" ? 1 : -1;
      }
      const rDiff = (b.reinforceCount || 1) - (a.reinforceCount || 1);
      if (rDiff !== 0) return rDiff;
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });

    const filtered = allMems.filter(m => {
      if (memStatusFilter === "active" && m.status === "mastered") return false;
      if (memStatusFilter === "mastered" && m.status !== "mastered") return false;
      if (memTypeFilter !== "all" && m.type !== memTypeFilter) return false;
      if (!q) return true;
      const kpNames = (m.kpIds || []).map(k => (TAGS ? TAGS.getKpName(k) : k)).join(" ");
      const patNames = (m.patternTags || []).map(p => (TAGS && TAGS.getPatternInfo(p) ? TAGS.getPatternInfo(p).name : p)).join(" ");
      const hay = `${m.summary} ${m.detail || ""} ${kpNames} ${patNames} ${(m.evidenceQids || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    const toolbarHtml = `
      <div class="notes-toolbar">
        <input type="search" id="${pfx}memHubSearchInput" data-hub-role="search" class="codex-search-input" value="${esc(memSearchQuery)}" placeholder="${searchPlaceholder}" />
        <div class="exam-filter-tabs">
          <button type="button" class="exam-tab ${memStatusFilter === "active" ? "active" : ""}" data-ms="active">🔥 活跃记忆</button>
          <button type="button" class="exam-tab ${memStatusFilter === "all" ? "active" : ""}" data-ms="all">全部</button>
          <button type="button" class="exam-tab ${memStatusFilter === "mastered" ? "active" : ""}" data-ms="mastered">✅ 已毕业</button>
        </div>
        <div class="exam-filter-tabs">
          <button type="button" class="exam-tab ${memTypeFilter === "all" ? "active" : ""}" data-mt="all">全类型</button>
          <button type="button" class="exam-tab ${memTypeFilter === "pitfall" ? "active" : ""}" data-mt="pitfall">🚧 踩坑</button>
          <button type="button" class="exam-tab ${memTypeFilter === "aha" ? "active" : ""}" data-mt="aha">💡 顿悟</button>
          <button type="button" class="exam-tab ${memTypeFilter === "strategy" ? "active" : ""}" data-mt="strategy">🧭 策略</button>
        </div>
        <button type="button" class="btn-duo btn-green btn-sm" data-hub-role="quick-add">+ 记一条记忆</button>
      </div>
    `;

    let cardsHtml = "";
    if (!filtered.length) {
      cardsHtml = `
        <div class="bank-card notes-empty">
          <div style="font-size:44px;margin-bottom:8px;">🧠</div>
          <h3>${store.memories.length ? "当前筛选下没有记忆卡片" : "AI 记忆库还空着，告别手写笔记，这样开始最快！"}</h3>
          <p style="color:var(--text-muted);margin-top:6px;max-width:560px;margin-inline:auto;">
            做题卡壳时点<strong>「🐳 问 AI / 记忆」</strong>和大肥鱼聊透，一键提炼自动沉淀到这里；以后再遇到<strong>同考点或跨章节同套路题</strong>，会在顶部防剧透轻量提醒你！
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="btn-duo btn-blue btn-sm" data-hub-role="empty-cfg">⚙️ 配置我的 AI Key（含免费方案）</button>
            <button type="button" class="btn-duo btn-outline btn-sm" data-hub-role="empty-add">⚡ 先手动记一条体验防剧透提醒</button>
          </div>
        </div>
      `;
    } else {
      cardsHtml = `<div class="notes-wall">${filtered.map(m => {
        const errInfo = TAGS ? TAGS.getErrorTypeInfo(m.errorType) : { icon: "📌", label: "心得" };
        const typeMeta =
          m.type === "pitfall" ? { cls: "type-pitfall", pill: "red", label: "🚧 踩坑避雷" }
          : m.type === "aha" ? { cls: "type-aha", pill: "green", label: "💡 顿悟直觉" }
          : { cls: "type-strategy", pill: "blue", label: "🧭 解题策略" };
        const kpPills = (m.kpIds || []).slice(0, 2).map(k =>
          `<span class="pill blue">🧩 ${esc(TAGS ? TAGS.getKpName(k) : k)}</span>`
        ).join("");
        const patPills = (m.patternTags || []).slice(0, 2).map(p => {
          const info = TAGS ? TAGS.getPatternInfo(p) : null;
          return info ? `<span class="pill">${info.icon} ${esc(info.name)}</span>` : "";
        }).join("");
        const gradHint = m.status !== "mastered" && m.type === "pitfall"
          ? `<span class="mem-grad-chip ${(m.consecutiveRight || 0) >= 3 ? "ready" : ""}">连对进度 ${Math.min(m.consecutiveRight || 0, 3)}/3${(m.consecutiveRight || 0) >= 3 ? " · 可毕业!" : ""}</span>`
          : "";
        return `
          <div class="note-wall-card mem-card ${typeMeta.cls} ${m.status === "mastered" ? "is-mastered" : ""}">
            <div class="note-wall-top">
              <div class="bank-pills">
                <span class="pill ${typeMeta.pill}">${typeMeta.label}</span>
                <span class="pill">${errInfo.icon} ${esc(errInfo.label)}</span>
                ${(m.reinforceCount || 1) >= 2 ? `<span class="pill red">🔥 复发 ×${m.reinforceCount}</span>` : ""}
                ${m.status === "mastered" ? `<span class="pill green">✅ 已毕业</span>` : ""}
              </div>
              <span class="note-wall-time">🕒 ${fmtTime(m.updatedAt)}</span>
            </div>
            <div class="mem-card-summary">${esc(m.summary)}</div>
            ${m.detail ? `<div class="mem-card-detail">${esc(m.detail)}</div>` : ""}
            <div class="bank-pills" style="margin-top:2px;">${kpPills}${patPills}${gradHint}</div>
            <div class="note-wall-actions" style="margin-top:6px;">
              <button type="button" class="btn-duo btn-blue btn-sm" data-mem-practice="${esc(m.id)}">🎯 练同类题</button>
              <button type="button" class="btn-duo btn-outline btn-sm" data-mem-grad="${esc(m.id)}">${m.status === "mastered" ? "↩ 重新激活" : "✅ 标记毕业"}</button>
              <button type="button" class="btn-duo btn-ghost btn-sm" data-mem-edit="${esc(m.id)}">✏️ 编辑</button>
              <button type="button" class="btn-duo btn-ghost btn-sm" data-mem-del="${esc(m.id)}">🗑</button>
            </div>
          </div>
        `;
      }).join("")}</div>`;
    }

    body.innerHTML = toolbarHtml + cardsHtml;

    // 绑定事件（严格限定在 body 内，避免双学科 DOM ID 冲突）
    const searchEl = body.querySelector("[data-hub-role='search']");
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        setActiveHost(subj);
        memSearchQuery = searchEl.value || "";
        renderHubMemoriesTab(body, state, store, h);
        const again = body.querySelector("[data-hub-role='search']");
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
      });
    }
    body.querySelectorAll("[data-ms]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        memStatusFilter = btn.dataset.ms;
        renderHubMemoriesTab(body, state, store, h);
      });
    });
    body.querySelectorAll("[data-mt]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        memTypeFilter = btn.dataset.mt;
        renderHubMemoriesTab(body, state, store, h);
      });
    });

    const addBtn = body.querySelector("[data-hub-role='quick-add']");
    if (addBtn) addBtn.addEventListener("click", () => { setActiveHost(subj); openMemoryEditModal(null); });
    const emptyAdd = body.querySelector("[data-hub-role='empty-add']");
    if (emptyAdd) emptyAdd.addEventListener("click", () => { setActiveHost(subj); openMemoryEditModal(null); });
    const emptyCfg = body.querySelector("[data-hub-role='empty-cfg']");
    if (emptyCfg) emptyCfg.addEventListener("click", () => { setActiveHost(subj); openAiConfigModal(); });

    body.querySelectorAll("[data-mem-grad]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        const updated = getMem().toggleMemoryStatus(state, btn.dataset.memGrad);
        saveAndSync(subj);
        renderMemoryHub(subj);
        if (h && h.showToast && updated) {
          h.showToast(updated.status === "mastered" ? "🎉 已标记毕业归档！下次做题不再打扰" : "🔥 已重新激活，遇到同类题会继续防重踩提醒");
        }
      });
    });

    body.querySelectorAll("[data-mem-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        openMemoryEditModal(btn.dataset.memEdit);
      });
    });

    body.querySelectorAll("[data-mem-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        getMem().deleteMemoryById(state, btn.dataset.memDel);
        saveAndSync(subj);
        renderMemoryHub(subj);
        if (h && h.showToast) h.showToast("🗑 已删除这条记忆");
      });
    });

    body.querySelectorAll("[data-mem-practice]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        const mem = store.memories.find(x => x.id === btn.dataset.memPractice);
        if (!mem || !TAGS) return;
        const sim = TAGS.findSimilarQuestions(
          { kpIds: mem.kpIds, patternTags: mem.patternTags },
          { excludeQids: [], limit: 3, preferLadder: true }
        );
        if (!sim.length) {
          if (h && h.showToast) h.showToast("未找到匹配同类题，可前往题库总览自由筛选");
          return;
        }
        const pick = sim[0];
        if (pick.source === "ladder" && pick.levelId && h && h.openLevelPreview) {
          h.showToast(`🎯 已定位同类题：${pick.title}`);
          h.openLevelPreview(pick.levelId);
        } else if (pick.source === "exam" && pick.examId && h && h.openExamBrief) {
          h.showToast(`🎯 已定位同类真题：${pick.title}`);
          h.openExamBrief(pick.examId);
        }
      });
    });
  }

  function renderHubThreadsTab(body, state, store, h) {
    const subj = h.subject;
    const TAGS = getTags(subj);
    const threads = Object.values(store.threads || {})
      .filter(t => t && ((t.messages && t.messages.length) || t.summary))
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

    if (!threads.length) {
      body.innerHTML = `
        <div class="bank-card notes-empty">
          <div style="font-size:44px;margin-bottom:8px;">💬</div>
          <h3>还没有保存过的 AI 答疑对话</h3>
          <p style="color:var(--text-muted);margin-top:6px;">在闯关答题、${h.hasExams ? "大邮整卷、" : ""}题库或错题本里点击「🐳 问 AI / 记忆」，每一道聊过的题都会完整归档在这里。</p>
        </div>
      `;
      return;
    }

    body.innerHTML = `<div class="mem-threads-list">${threads.map(t => {
      const kpPills = (t.kpIds || []).slice(0, 2).map(k =>
        `<span class="pill blue">🧩 ${esc(TAGS ? TAGS.getKpName(k) : k)}</span>`
      ).join("");
      const lastMsg = (t.messages || [])[(t.messages || []).length - 1];
      const preview = t.summary || (lastMsg ? String(lastMsg.content || "").slice(0, 140) : "");
      return `
        <div class="bank-card mem-thread-card">
          <div class="bank-card-top">
            <div class="bank-pills">
              <span class="pill ${t.source === "exam" ? "blue" : "green"}">${t.source === "exam" ? "📝 整卷" : "🗺️ 天梯"} · ${esc(t.title || t.qid)}</span>
              ${kpPills}
              <span class="pill">💬 ${(t.messages || []).length} 条消息</span>
            </div>
            <span class="note-wall-time">🕒 ${fmtTime(t.updatedAt)}</span>
          </div>
          <div class="note-wall-prompt">${window.MathRender ? window.MathRender.format(t.prompt || "") : esc(t.prompt || "")}</div>
          ${preview ? `<div class="mem-thread-summary"><strong>📌 答疑摘要：</strong>${esc(preview)}</div>` : ""}
          <div class="note-wall-actions" style="margin-top:6px;">
            <button type="button" class="btn-duo btn-blue btn-sm" data-thread-open="${esc(t.qid)}">🐳 打开继续追问 / 提炼记忆</button>
            <button type="button" class="btn-duo btn-ghost btn-sm" data-thread-del="${esc(t.qid)}">🗑 删除档案</button>
          </div>
        </div>
      `;
    }).join("")}</div>`;

    body.querySelectorAll("[data-thread-open]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        const t = store.threads[btn.dataset.threadOpen];
        if (!t) return;
        const fullCtx = (h && h.resolveQuestionContextById && h.resolveQuestionContextById(t.qid)) || t;
        openTutorForQuestion(fullCtx, { spoilerFree: false, viewKind: "review", subject: subj });
      });
    });

    body.querySelectorAll("[data-thread-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        getMem().deleteThread(state, btn.dataset.threadDel);
        saveAndSync(subj);
        renderMemoryHub(subj);
        if (h && h.showToast) h.showToast("🗑 已删除该题答疑档案");
      });
    });
  }

  function renderHubProfileTab(body, state, store, obj, h) {
    const subj = h.subject;
    const TUTOR = getTutor();
    const isReady = TUTOR && TUTOR.isConfigured();
    const diag = store.profile && store.profile.aiDiagnosis;
    const goalPlaceholder = subj === "mathan"
      ? "例：北邮数分期末冲 90+ / 补救中值定理、反常积分与级数"
      : "例：北邮线代期末冲 90+ / 补救特征值与二次型";

    const weakKpsHtml = obj.weakKps.length
      ? obj.weakKps.map(k => `
          <div class="prof-risk-row">
            <div class="prof-risk-name">🧩 ${esc(k.name)}</div>
            <div class="prof-risk-meta">
              ${k.activePitfalls ? `<span class="pill red">避坑×${k.activePitfalls}</span>` : ""}
              ${k.mistakeCount ? `<span class="pill">错题×${k.mistakeCount}</span>` : ""}
              ${k.wrong ? `<span class="pill">答错×${k.wrong}</span>` : ""}
              ${k.aiAsked ? `<span class="pill blue">问AI×${k.aiAsked}</span>` : ""}
            </div>
          </div>
        `).join("")
      : `<div class="prof-empty-hint">还没有足够的错题/提问数据，去刷一关天梯或做几道题，画像会自动浮现！</div>`;

    const patHtml = obj.riskyPatterns.length
      ? `<div class="bank-pills" style="margin-top:8px;">${obj.riskyPatterns.map(p =>
          `<span class="pill amber">${p.info.icon} ${esc(p.info.name)} · 风险 ${Math.round(p.score)}</span>`
        ).join("")}</div>`
      : `<div class="prof-empty-hint">暂无高频跨章节易错模式记录。</div>`;

    let diagHtml = "";
    if (diagnosisLoading) {
      diagHtml = `
        <div class="prof-diag-card is-loading">
          <div class="prof-diag-loading">🐳 大肥鱼正在读取你的全部刷题数据 + 错题 + Memory，替你画个人学习画像与考前复盘方案……</div>
        </div>
      `;
    } else if (diag) {
      const causesHtml = (diag.rootCauses || []).map(c => `
        <div class="diag-cause-item sev-${esc(c.severity || "high")}">
          <div class="diag-cause-head">
            <strong>${c.severity === "high" ? "🔴" : "🟠"} ${esc(c.title)}</strong>
          </div>
          <div class="diag-cause-ev">${esc(c.evidence)}</div>
          <div class="diag-cause-fix">👉 考场纠偏：${esc(c.fix)}</div>
        </div>
      `).join("");

      const planHtml = (diag.sprintPlan || []).map(s => `
        <div class="diag-plan-step">
          <span class="pill blue">${esc(s.step)}</span>
          <div><strong>${esc(s.focus)}</strong> — ${esc(s.action)}</div>
        </div>
      `).join("");

      const drillsHtml = (diag.customDrills || []).map((d, i) => `
        <details class="diag-drill-card">
          <summary><strong>⚡ 专属防重踩自测 ${i + 1}：</strong>${esc(d.prompt)}</summary>
          <div class="diag-drill-body">
            ${d.hint ? `<div style="color:#b45309;margin-bottom:6px;">💡 防剧透提示：${esc(d.hint)}</div>` : ""}
            <div><strong>✅ 参考答案：</strong>${esc(d.answer)}</div>
          </div>
        </details>
      `).join("");

      diagHtml = `
        <div class="prof-diag-card">
          <div class="prof-diag-top">
            <div>
              <span class="pill blue">✨ AI 深度画像报告 · ${esc(diag.model || "")}</span>
              <span class="note-wall-time" style="margin-left:8px;">生成于 ${fmtTime(diag.generatedAt)}</span>
            </div>
            <button type="button" class="btn-duo btn-blue btn-sm" data-prof-role="gen-diag">🔄 重新生成画像</button>
          </div>
          <h3 class="prof-diag-headline">“${esc(diag.headline)}”</h3>
          <p class="prof-diag-overview">${esc(diag.overview)}</p>
          ${(diag.strengths || []).length ? `<div class="bank-pills" style="margin-bottom:12px;">${diag.strengths.map(s => `<span class="pill green">✓ ${esc(s)}</span>`).join("")}</div>` : ""}
          ${causesHtml ? `<div class="prof-sub-title">🎯 跨题共性失分根因</div><div class="diag-causes-grid">${causesHtml}</div>` : ""}
          ${planHtml ? `<div class="prof-sub-title">🚀 考前最短提分路线</div><div class="diag-plan-list">${planHtml}</div>` : ""}
          ${drillsHtml ? `<div class="prof-sub-title">🧪 针对你死穴的 1 分钟自测（点开验答案）</div><div class="diag-drills-list">${drillsHtml}</div>` : ""}
        </div>
      `;
    } else {
      diagHtml = `
        <div class="prof-diag-card is-empty">
          <h3>✨ 让 AI 读完你的全部答题 + Memory，代劳画画像与复盘</h3>
          <p style="color:var(--text-muted);margin:6px 0 14px;">无需自己手写复盘总结！系统已自动整理你的客观刷题覆盖率、高频错题与 AI 对话 Memory。</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-duo btn-blue" data-prof-role="gen-diag">${isReady ? "✨ 立即让大肥鱼生成画像报告" : "⚙️ 配置我的 AI Key 后一键生成"}</button>
            <button type="button" class="btn-duo btn-outline" data-prof-role="copy-pkt">📋 免 Key：一键复制学情档案发给 DeepSeek R1</button>
          </div>
        </div>
      `;
    }

    const secondKpi = h.hasExams
      ? `<div class="prof-kpi"><span>归档整卷</span><strong>${obj.examCount} 套</strong></div>`
      : `<div class="prof-kpi"><span>通关关卡</span><strong>${obj.completedLevelCount} 关</strong></div>`;

    body.innerHTML = `
      <div class="prof-grid">
        <div class="bank-card">
          <div class="prof-card-title">📊 客观学情画像（程序自动计算 · 零手工）</div>
          <div class="prof-kpi-row">
            <div class="prof-kpi"><span>点亮考点</span><strong>${obj.litKpCount}/${obj.totalKpCount}</strong></div>
            ${secondKpi}
            <div class="prof-kpi"><span>待清错题</span><strong>${obj.ladderMistakeCount + obj.examMistakeCount} 题</strong></div>
            <div class="prof-kpi"><span>活跃避坑</span><strong>${obj.activeMemoryCount} 条</strong></div>
          </div>
          <div class="prof-sub-title">🔥 薄弱考点风险榜 TOP</div>
          ${weakKpsHtml}
          <div class="prof-sub-title">🎛️ 高频跨章节易错套路</div>
          ${patHtml}
        </div>

        <div class="bank-card">
          <div class="prof-card-title">👤 告诉 AI 我是谁（会注入每次对话与复盘）</div>
          <label class="ai-field-label">当前学习目标</label>
          <input type="text" data-prof-role="goal" class="duo-input-sm" value="${esc(store.profile.goal || "")}" placeholder="${goalPlaceholder}" />
          <label class="ai-field-label" style="margin-top:10px;">我喜欢的 AI 讲解风格</label>
          <textarea data-prof-role="style" class="duo-textarea-sm" rows="3" placeholder="例：先用几何直觉或简单反例讲清本质，再给考场得分步骤，不要废话">${esc(store.profile.preferredStyle || "")}</textarea>
          <div style="margin-top:10px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn-duo btn-green btn-sm" data-prof-role="save-pref">💾 保存我的画像偏好</button>
          </div>
        </div>
      </div>

      ${diagHtml}
    `;

    const savePrefBtn = body.querySelector("[data-prof-role='save-pref']");
    if (savePrefBtn) {
      savePrefBtn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        const goalEl = body.querySelector("[data-prof-role='goal']");
        const styleEl = body.querySelector("[data-prof-role='style']");
        store.profile.goal = ((goalEl && goalEl.value) || "").trim();
        store.profile.preferredStyle = ((styleEl && styleEl.value) || "").trim();
        store.profile.updatedAt = Date.now();
        saveAndSync(subj);
        if (h && h.showToast) h.showToast("💾 个人画像偏好已保存，将自动注入后续 AI 对话！");
      });
    }

    const genBtn = body.querySelector("[data-prof-role='gen-diag']");
    if (genBtn) {
      genBtn.addEventListener("click", () => { setActiveHost(subj); triggerGenerateDiagnosis(subj); });
    }
    const copyPktBtn = body.querySelector("[data-prof-role='copy-pkt']");
    if (copyPktBtn) {
      copyPktBtn.addEventListener("click", () => {
        setActiveHost(subj);
        const md = getMem().buildMemoryPacketMarkdown(state, { includePromptFooter: true });
        copyToClipboard(md, "📋 已复制完整 MEMORY.md 学情档案！直接粘贴给 DeepSeek / ChatGPT 即可代劳复盘 ✨");
      });
    }
  }

  async function triggerGenerateDiagnosis(subj) {
    const h = getHost(subj);
    const TUTOR = getTutor();
    const state = h ? h.getState() : null;
    if (!TUTOR || !state || !h) return;
    setActiveHost(h.subject);
    if (!TUTOR.isConfigured()) {
      openAiConfigModal();
      return;
    }
    if (diagnosisLoading) return;
    activeHubTab = "profile";
    diagnosisLoading = true;
    renderMemoryHub(h.subject);
    try {
      await TUTOR.generateLearnerDiagnosis(state);
      diagnosisLoading = false;
      saveAndSync(h.subject);
      renderMemoryHub(h.subject);
      if (window.DuoSound) window.DuoSound.fanfare();
      if (h.showToast) h.showToast("✨ 个人学习画像与考前复盘报告已生成！");
    } catch (err) {
      diagnosisLoading = false;
      renderMemoryHub(h.subject);
      if (h.showToast) h.showToast(`❌ 生成画像失败：${err.message || err}`);
    }
  }

  function renderHubPacketTab(body, state, h) {
    const subj = h.subject;
    const KP = getKpCatalog(subj);
    const MEM = getMem();
    const groups = (KP && KP.GROUPS) || [];
    const selectedArr = packetSelectedGroups.size ? Array.from(packetSelectedGroups) : null;
    const previewMd = MEM.buildMemoryPacketMarkdown(state, {
      groupIds: selectedArr,
      ...packetOpts
    });

    const groupChips = groups.map(g => {
      const on = packetSelectedGroups.has(g.id);
      return `<button type="button" class="pkt-chip ${on ? "active" : ""}" data-pkt-grp="${esc(g.id)}">${g.icon} ${esc(g.name.replace(/^[^、·]+[、·]\s*/, "").slice(0, 10))}</button>`;
    }).join("");

    body.innerHTML = `
      <div class="bank-card">
        <div class="prof-card-title">⚡ 一键导出「给 AI 读的个人记忆档案（MEMORY.md）」</div>
        <p style="color:var(--text-muted);font-size:13px;margin-bottom:12px;">
          无论你是在豆包、DeepSeek R1、ChatGPT 还是 Claude 开新对话，直接把下面这份浓缩记忆丢给它，AI 瞬间掌握你整学期的错因、盲区与偏好，直接代劳复盘和出变式押题！
        </p>

        <div class="me-section-label">1. 筛选知识板块（不勾选默认导出全部板块）</div>
        <div class="pkt-chips-wrap">
          <button type="button" class="pkt-chip ${packetSelectedGroups.size === 0 ? "active" : ""}" data-pkt-role="all-groups">🌐 全部板块</button>
          ${groupChips}
        </div>

        <div class="me-options-list" style="margin:12px 0;">
          <label class="me-check-item"><input type="checkbox" data-pkt-opt="includeMistakes" ${packetOpts.includeMistakes ? "checked" : ""} /><span>附带未消除的代表性错题（含错选干扰项）</span></label>
          <label class="me-check-item"><input type="checkbox" data-pkt-opt="includeThreads" ${packetOpts.includeThreads ? "checked" : ""} /><span>附带近期单题 AI 答疑一句话摘要</span></label>
          <label class="me-check-item"><input type="checkbox" data-pkt-opt="includePromptFooter" ${packetOpts.includePromptFooter ? "checked" : ""} /><span>末尾附带「AI 深度复盘 & 出变式题」私教指令</span></label>
        </div>

        <div class="pkt-actions-row">
          <button type="button" class="btn-duo btn-blue" data-pkt-role="copy">📋 一键复制喂给 AI（约 ${previewMd.length} 字）</button>
          <button type="button" class="btn-duo btn-outline" data-pkt-role="download">💾 下载 MEMORY.md</button>
        </div>

        <pre class="pkt-preview">${esc(previewMd)}</pre>
      </div>
    `;

    const allBtn = body.querySelector("[data-pkt-role='all-groups']");
    if (allBtn) {
      allBtn.addEventListener("click", () => {
        setActiveHost(subj);
        packetSelectedGroups.clear();
        renderHubPacketTab(body, state, h);
      });
    }
    body.querySelectorAll("[data-pkt-grp]").forEach(btn => {
      btn.addEventListener("click", () => {
        setActiveHost(subj);
        const gid = btn.dataset.pktGrp;
        if (packetSelectedGroups.has(gid)) packetSelectedGroups.delete(gid);
        else packetSelectedGroups.add(gid);
        renderHubPacketTab(body, state, h);
      });
    });
    body.querySelectorAll("[data-pkt-opt]").forEach(el => {
      el.addEventListener("change", () => {
        setActiveHost(subj);
        packetOpts[el.dataset.pktOpt] = el.checked;
        renderHubPacketTab(body, state, h);
      });
    });

    const copyBtn = body.querySelector("[data-pkt-role='copy']");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        setActiveHost(subj);
        copyToClipboard(previewMd, "📋 已复制 MEMORY.md！粘贴发给任意 AI 即可开启专属复盘 ✨");
      });
    }
    const dlBtn = body.querySelector("[data-pkt-role='download']");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const blob = new Blob([previewMd], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${subj}-MEMORY-${new Date().toISOString().slice(0, 10)}.md`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (h && h.showToast) h.showToast("💾 MEMORY.md 已下载！");
      });
    }
  }

  // ==================== 4. 「🐳 大肥鱼 AI 答疑 & 记忆工作台」弹窗 ====================
  function openTutorForQuestion(rawCtx, opts = {}) {
    const modal = document.getElementById("aiTutorModal");
    if (!modal || !rawCtx) return;
    const subj = opts.subject || rawCtx.subject || activeSubject || "linalg";
    setActiveHost(subj);
    const state = getState(subj);
    const MEM = getMem();
    const env = getSubjectEnv(subj);
    const TUTOR = getTutor();
    if (!state || !MEM || !env.TAGS || !TUTOR) return;

    const tags = MEM.resolveTagsForEnv(env, rawCtx);
    const qid = rawCtx.qid || rawCtx.id || "";
    tutorCtx = {
      ...rawCtx,
      subject: subj,
      qid,
      kpIds: tags.kpIds,
      patternTags: tags.patternTags,
      onChanged: opts.onChanged || null
    };

    const cfg = TUTOR.loadConfig();
    const store = MEM.ensureStore(state, subj);
    const comp = store.companion || MEM.createDefaultCompanion(subj);

    tutorSpoilerFree = opts.spoilerFree !== undefined ? !!opts.spoilerFree : !!cfg.socraticDefault;
    tutorMode = opts.mode || comp.defaultMode || "teacher";
    tutorViewKind = opts.viewKind || rawCtx.viewKind || (rawCtx.source === "exam" ? "exam" : "ladder");
    tutorCtx.viewKind = tutorViewKind;

    // 确保 thread 元信息同步
    const existing = MEM.getThread(state, qid);
    if (existing) {
      MEM.upsertThread(state, qid, {
        title: tutorCtx.title || existing.title,
        prompt: tutorCtx.prompt || existing.prompt,
        kpIds: tags.kpIds,
        patternTags: tags.patternTags
      });
    }

    // 打开问 AI 时默认保留原题对照区，方便边看题干和选项边读 AI 回复
    tutorShowQuestion = true;

    renderTutorModal();
    modal.classList.remove("hidden");
    syncAiStatusBadges();

    setTimeout(() => {
      const inp = document.getElementById("tutorInputBox");
      if (inp) {
        try { inp.focus(); } catch {}
      }
    }, 60);
  }

  function closeTutorModal() {
    if (tutorAbortCtrl) {
      try { tutorAbortCtrl.abort(); } catch {}
      tutorAbortCtrl = null;
    }
    tutorIsStreaming = false;
    tutorFullscreen = false;
    const box = document.getElementById("tutorModalBox");
    if (box) box.classList.remove("is-fullscreen");
    const modal = document.getElementById("aiTutorModal");
    if (modal) modal.classList.add("hidden");
    if (tutorCtx && tutorCtx.onChanged) {
      try { tutorCtx.onChanged(); } catch {}
    }
    tutorCtx = null;
  }

  function renderTutorModal() {
    if (!tutorCtx) return;
    const subj = tutorCtx.subject || activeSubject || "linalg";
    const state = getState(subj);
    const MEM = getMem();
    const TAGS = getTags(subj);
    const TUTOR = getTutor();
    const store = MEM.ensureStore(state, subj);
    const comp = store.companion || MEM.createDefaultCompanion(subj);
    const ctxOpts = comp.contextOptions || {};
    const compName = comp.name || "大肥鱼";
    const configured = TUTOR.isConfigured();
    const thread = MEM.getThread(state, tutorCtx.qid);
    const messages = (thread && thread.messages) || [];
    const qMems = MEM.getQuestionMemories(state, tutorCtx.qid);
    const recalled = typeof MEM.recallSimilarMistakes === "function"
      ? MEM.recallSimilarMistakes(state, tutorCtx, { limit: 3, subject: subj })
      : { items: [], typeLabel: "" };

    // 伴侣名称、视图徽章、模式切换、全屏态
    const compBadge = document.getElementById("tutorCompanionBadge");
    if (compBadge) compBadge.textContent = `🐳 ${compName} · AI 学习伴侣`;
    const viewBadge = document.getElementById("tutorViewBadge");
    if (viewBadge) viewBadge.textContent = getViewLabel(tutorViewKind, subj);

    document.querySelectorAll("#tutorModeSwitch .tutor-mode-seg").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.aiMode === tutorMode);
    });

    const box = document.getElementById("tutorModalBox");
    if (box) {
      box.classList.toggle("is-fullscreen", tutorFullscreen);
      box.classList.toggle("has-question-pane", tutorShowQuestion);
    }
    const fsBtn = document.getElementById("tutorFullscreenBtn");
    if (fsBtn) fsBtn.textContent = tutorFullscreen ? "🗗 退出全屏" : "⛶ 全屏";
    const toggleQBtn = document.getElementById("tutorToggleQuestionBtn");
    if (toggleQBtn) {
      toggleQBtn.classList.toggle("active", tutorShowQuestion);
      toggleQBtn.textContent = tutorShowQuestion ? "📄 对照原题" : "📄 显示原题";
    }
    const qPane = document.getElementById("tutorQuestionPane");
    if (qPane) qPane.classList.toggle("hidden", !tutorShowQuestion);

    // 标题与标签
    document.getElementById("tutorModalTitle").textContent = tutorCtx.title || `${compName} AI 伴学`;
    const tagsEl = document.getElementById("tutorModalTags");
    if (tagsEl && TAGS) {
      const kpHtml = (tutorCtx.kpIds || []).map(k => `<span class="pill blue">🧩 ${esc(TAGS.getKpName(k))}</span>`).join("");
      const patHtml = (tutorCtx.patternTags || []).map(p => {
        const info = TAGS.getPatternInfo(p);
        return info ? `<span class="pill">${info.icon} ${esc(info.name)}</span>` : "";
      }).join("");
      tagsEl.innerHTML = kpHtml + patHtml;
    }

    // 原题对照区（题干 + 全部选项 A/B/C/D + 可选错选标注/草稿）
    const promptEl = document.getElementById("tutorPromptPreview");
    if (promptEl) {
      const fmt = txt => (window.MathRender ? window.MathRender.format(txt || "") : esc(txt || ""));
      let qHtml = `<div class="tutor-q-stem">${fmt(tutorCtx.prompt || "")}</div>`;
      if (tutorCtx.figureSvg) {
        qHtml += `<div class="exam-item-figure is-compact">${tutorCtx.figureSvg}</div>`;
      }
      if (Array.isArray(tutorCtx.options) && tutorCtx.options.length) {
        const wrongText = String(tutorCtx.userWrongChoice || "").trim();
        qHtml += `<div class="tutor-q-opts">` + tutorCtx.options.map((opt, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const optStr = String(opt == null ? "" : opt);
          const isWrong = wrongText && (wrongText === optStr || wrongText.startsWith(`${letter}.`) || wrongText.startsWith(`${letter} `));
          return `<div class="tutor-q-opt${isWrong ? " is-wrong" : ""}"><span class="tutor-q-opt-key">${letter}.</span><div class="tutor-q-opt-body">${fmt(optStr)}${isWrong ? '<span class="tutor-q-wrong-tag">上次错选</span>' : ""}</div></div>`;
        }).join("") + `</div>`;
      }
      if (tutorCtx.scratchpad && String(tutorCtx.scratchpad).trim()) {
        qHtml += `<details class="tutor-q-scratch"><summary>📝 我的草稿</summary><pre>${esc(String(tutorCtx.scratchpad).trim())}</pre></details>`;
      }
      promptEl.innerHTML = qHtml;
    }

    // 防剧透模式开关（仅教师模式生效，纯净模式与拓展模式隐藏避免干扰）
    const socBtn = document.getElementById("tutorSpoilerToggleBtn");
    if (socBtn) {
      socBtn.classList.toggle("hidden", tutorMode !== "teacher");
      socBtn.classList.toggle("active", tutorSpoilerFree);
      socBtn.textContent = tutorSpoilerFree ? "🛡️ 防剧透：开" : "📖 完整复盘";
    }

    // 顶部的同类型历史错题透视条（纯净模式隐藏，仅在确实做错过同类型题时出现）
    const recallStrip = document.getElementById("tutorRecallStrip");
    if (recallStrip) {
      if (tutorMode !== "pure" && ctxOpts.injectMemories !== false && recalled.items.length) {
        recallStrip.classList.remove("hidden");
        recallStrip.innerHTML = `
          <span class="tutor-recall-label">⚠️ 曾做错同类型题（${esc(recalled.typeLabel || "")} · ${recalled.totalMatched || recalled.items.length} 道）：</span>
          ${recalled.items.map(r => `<span class="tutor-recall-chip" title="${esc(r.title)}">${r.source === "exam" ? "📝" : "🗺️"} ${esc(r.title)}</span>`).join("")}
        `;
      } else {
        recallStrip.classList.add("hidden");
      }
    }

    // 按当前模式与学科动态渲染快捷提问胶囊
    const qpWrap = document.getElementById("tutorQuickPrompts");
    if (qpWrap) {
      const expandList = EXPAND_QUICK_PROMPTS_BY_SUBJECT[subj] || EXPAND_QUICK_PROMPTS_BY_SUBJECT.linalg;
      const list = tutorMode === "pure" ? PURE_QUICK_PROMPTS : (tutorMode === "expand" ? expandList : TEACHER_QUICK_PROMPTS);
      qpWrap.innerHTML = list.map((item, idx) =>
        `<button type="button" class="tutor-chip ${tutorMode === "expand" ? "is-expand" : (tutorMode === "pure" ? "is-pure" : "")}" data-qidx="${idx}">${esc(item.label)}</button>`
      ).join("");
      qpWrap.querySelectorAll(".tutor-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          const item = list[Number(btn.dataset.qidx)];
          if (item) sendTutorMessage(item.text);
        });
      });
    }

    // 更新上下文参数透明提示条
    const ctxHintEl = document.getElementById("tutorCtxHint");
    if (ctxHintEl) {
      const rawHist = ctxOpts.historyLimit != null ? Number(ctxOpts.historyLimit) : 60;
      const histLabel = (rawHist <= 0 || rawHist >= 120) ? "记忆不限（全部）" : `记忆近 ${rawHist} 条`;
      const rawTok = (tutorMode === "expand" || tutorMode === "pure")
        ? Number(ctxOpts.maxTokensExpand || 0)
        : Number(ctxOpts.maxTokensTeacher || 0);
      const tokLabel = rawTok > 0 ? `最大输出 ${rawTok}` : "最大输出 不限（模型默认）";
      const modeName = tutorMode === "pure" ? "🫧 纯净模式（仅发题目信息，零额外提示词）" : (tutorMode === "expand" ? "🚀 拓展模式" : "👨‍🏫 教师模式");
      ctxHintEl.textContent = `${modeName} · ${histLabel} · ${tokLabel}`;
    }

    renderTutorChatMessages(messages, configured, compName, subj);

    const extractBtn = document.getElementById("tutorExtractBtn");
    if (extractBtn) {
      extractBtn.disabled = !configured || messages.length === 0 || tutorIsStreaming || tutorIsExtracting;
      extractBtn.textContent = tutorIsExtracting ? "⏳ 正在提炼 Memory…" : "🧠 从对话提炼存入 Memory";
    }
    const qMemBar = document.getElementById("tutorSavedMemBar");
    if (qMemBar) {
      if (qMems.length) {
        qMemBar.classList.remove("hidden");
        qMemBar.innerHTML = `<span>已为本题沉淀 ${qMems.length} 条 Memory：</span>` + qMems.map(m =>
          `<span class="pill ${m.type === "pitfall" ? "red" : "green"}">${m.type === "pitfall" ? "🚧" : "💡"} ${esc(m.summary.slice(0, 28))}${m.summary.length > 28 ? "…" : ""}</span>`
        ).join("");
      } else {
        qMemBar.classList.add("hidden");
      }
    }
  }

  function renderTutorChatMessages(messages, configured, compName = "大肥鱼", subj = activeSubject) {
    const list = document.getElementById("tutorMessagesList");
    if (!list) return;

    if (!configured && !messages.length) {
      list.innerHTML = `
        <div class="tutor-setup-card">
          <div style="font-size:38px;margin-bottom:8px;">🐳🔑</div>
          <h3>接上你自己的 AI Key，解锁「教师模式 / 拓展模式」与自动 Memory！</h3>
          <p>纯前端直连你的 AI 接口（支持<strong>智谱 GLM-4-Flash 免费额度</strong> / DeepSeek / 硅基流动 / 本地 Ollama），Key 仅存你本机且<strong>线代与数分通用</strong>，不走任何中转服务器。</p>
          <div class="tutor-setup-actions">
            <button type="button" class="btn-duo btn-blue" id="tutorInlineOpenCfgBtn">⚙️ 1 分钟配置 Key（含 Agent 代办手册）</button>
            <button type="button" class="btn-duo btn-outline" id="tutorInlineOpenCompBtn">🎭 定制我的 AI 学习伴侣</button>
          </div>
        </div>
      `;
      const cfgBtn = document.getElementById("tutorInlineOpenCfgBtn");
      if (cfgBtn) cfgBtn.addEventListener("click", () => openAiConfigModal());
      const compBtn = document.getElementById("tutorInlineOpenCompBtn");
      if (compBtn) compBtn.addEventListener("click", () => openCompanionModal());
      return;
    }

    if (!messages.length) {
      const modeTip = tutorMode === "pure"
        ? "当前是<strong>🫧 纯净模式</strong>：只向 AI 发送本题题干与选项，<strong>不附加任何人设、视图、记忆或规则提示词</strong>，完全释放原生模型自由作答！"
        : (tutorMode === "expand"
          ? "当前是<strong>🚀 拓展模式</strong>：除了讲清本题，我会主动帮你延伸背后的定理网络、几何/工程直觉与常见变式！"
          : "当前是<strong>👨‍🏫 教师模式</strong>：我会紧扣本题帮你拆解破题思路、核心公式与考场规范步骤；想零束缚可切「🫧 纯净模式」，想多听拓展可切「🚀 拓展模式」～");
      list.innerHTML = `
        <div class="tutor-welcome-bubble">
          <div class="tutor-bubble-head">${tutorMode === "pure" ? "🫧 纯净对话" : `🐳 ${esc(compName)} · ${getViewLabel(tutorViewKind, subj)}`}</div>
          <div>${modeTip}</div>
        </div>
      `;
      return;
    }

    const renderAiBubbleHtml = (content, reasoning, isThinkingNow) => {
      const thinkHtml = reasoning
        ? `<details class="tutor-think-box"${isThinkingNow ? " open" : ""}><summary>${isThinkingNow ? "💭 深度思考中…" : "💭 已深度思考（点击展开过程）"}</summary><div class="tutor-think-body">${esc(reasoning)}</div></details>`
        : "";
      return thinkHtml + renderRichReply(content);
    };

    list.innerHTML = messages.map((m, idx) => {
      const isUser = m.role === "user";
      return `
        <div class="tutor-msg ${isUser ? "is-user" : "is-ai"}">
          <div class="tutor-bubble">
            <div class="tutor-bubble-head">
              <span>${isUser ? "🧑 我" : `🐳 ${esc(compName)}`}</span>
            </div>
            <div class="tutor-bubble-body">${isUser ? renderRichReply(m.content) : renderAiBubbleHtml(m.content, m.reasoning, false)}</div>
          </div>
        </div>
      `;
    }).join("");

    list.scrollTop = list.scrollHeight;

    list.querySelectorAll("[data-pin-msg]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.pinMsg);
        const msg = messages[idx];
        if (!msg || !tutorCtx) return;
        if (window.DuoSound) window.DuoSound.click();
        const firstLine = String(msg.content || "").split(/\n+/).map(s => s.trim()).filter(Boolean)[0] || "";
        const draft = firstLine.replace(/[*#`>]/g, "").slice(0, 60);
        openMemoryEditModal(null, {
          type: tutorMode === "expand" ? "aha" : "pitfall",
          summary: draft,
          detail: String(msg.content || "").slice(0, 220),
          kpIds: tutorCtx.kpIds || [],
          patternTags: tutorCtx.patternTags || [],
          qid: tutorCtx.qid
        });
      });
    });
  }

  async function sendTutorMessage(customText) {
    if (!tutorCtx || tutorIsStreaming) return;
    const TUTOR = getTutor();
    const MEM = getMem();
    const state = getState();
    if (!TUTOR.isConfigured()) {
      openAiConfigModal();
      return;
    }

    const inputEl = document.getElementById("tutorInputBox");
    const text = String(customText != null ? customText : (inputEl ? inputEl.value : "")).trim();
    if (!text) return;
    if (inputEl && customText == null) inputEl.value = "";

    const thread = MEM.upsertThread(state, tutorCtx.qid, {
      source: tutorCtx.source || "ladder",
      levelId: tutorCtx.levelId || "",
      examId: tutorCtx.examId || "",
      title: tutorCtx.title || tutorCtx.qid,
      prompt: tutorCtx.prompt || "",
      kpIds: tutorCtx.kpIds || [],
      patternTags: tutorCtx.patternTags || []
    });

    thread.messages.push({ role: "user", content: text, ts: Date.now() });
    thread.messages.push({ role: "assistant", content: "▍ 思考中…", ts: Date.now() });
    MEM.recordAiAsked(state, tutorCtx.kpIds, tutorCtx.patternTags);
    saveAndSync();

    tutorIsStreaming = true;
    tutorAbortCtrl = new AbortController();
    syncTutorSendButton();
    renderTutorModal();

    const aiMsgRef = thread.messages[thread.messages.length - 1];
    try {
      const historyForApi = thread.messages.slice(0, -1);
      const fullReply = await TUTOR.streamTutorReply(state, tutorCtx, historyForApi, {
        subject: tutorCtx.subject || activeSubject,
        mode: tutorMode,
        viewKind: tutorViewKind,
        spoilerFree: tutorSpoilerFree,
        signal: tutorAbortCtrl.signal,
        onReasoning: (_, fullReason) => {
          aiMsgRef.reasoning = fullReason;
          const list = document.getElementById("tutorMessagesList");
          if (list) {
            const bodies = list.querySelectorAll(".tutor-msg.is-ai .tutor-bubble-body");
            const lastBody = bodies[bodies.length - 1];
            if (lastBody) {
              const hasAns = aiMsgRef.content && aiMsgRef.content !== "▍ 思考中…";
              lastBody.innerHTML = `<details class="tutor-think-box"${hasAns ? "" : " open"}><summary>${hasAns ? "💭 已深度思考（点击展开过程）" : "💭 深度思考中…"}</summary><div class="tutor-think-body">${esc(fullReason)}</div></details>${hasAns ? renderRichReply(aiMsgRef.content) : ""}`;
              list.scrollTop = list.scrollHeight;
            }
          }
        },
        onDelta: (_, full) => {
          aiMsgRef.content = full;
          const list = document.getElementById("tutorMessagesList");
          if (list) {
            const bodies = list.querySelectorAll(".tutor-msg.is-ai .tutor-bubble-body");
            const lastBody = bodies[bodies.length - 1];
            if (lastBody) {
              const thinkHtml = aiMsgRef.reasoning
                ? `<details class="tutor-think-box"><summary>💭 已深度思考（点击展开过程）</summary><div class="tutor-think-body">${esc(aiMsgRef.reasoning)}</div></details>`
                : "";
              lastBody.innerHTML = thinkHtml + renderRichReply(full);
              list.scrollTop = list.scrollHeight;
            }
          }
        }
      });
      aiMsgRef.content = fullReply || "（AI 返回了空内容，请重试）";
      aiMsgRef.ts = Date.now();
      saveAndSync();
    } catch (err) {
      if (err && err.name === "AbortError") {
        aiMsgRef.content = (aiMsgRef.content === "▍ 思考中…" ? "（已停止生成）" : aiMsgRef.content + "\n\n（已停止生成）");
      } else {
        aiMsgRef.content = `❌ 请求失败：${err.message || err}`;
      }
      saveAndSync();
    } finally {
      tutorIsStreaming = false;
      tutorAbortCtrl = null;
      syncTutorSendButton();
      renderTutorModal();
    }
  }

  function syncTutorSendButton() {
    const btn = document.getElementById("tutorSendBtn");
    if (!btn) return;
    if (tutorIsStreaming) {
      btn.textContent = "⏹ 停止";
      btn.className = "btn-duo btn-red btn-sm";
    } else {
      btn.textContent = "发送 ↵";
      btn.className = "btn-duo btn-blue btn-sm";
    }
  }

  async function runMemoryExtraction() {
    if (!tutorCtx || tutorIsExtracting || tutorIsStreaming) return;
    const TUTOR = getTutor();
    const MEM = getMem();
    const state = getState();
    if (!TUTOR.isConfigured()) {
      openAiConfigModal();
      return;
    }
    const thread = MEM.getThread(state, tutorCtx.qid);
    if (!thread || !thread.messages || !thread.messages.length) {
      if (host && host.showToast) host.showToast("先和大肥鱼聊一轮再提炼记忆吧！");
      return;
    }

    tutorIsExtracting = true;
    renderTutorModal();
    try {
      const res = await TUTOR.extractMemoriesFromThread(state, tutorCtx, thread.messages);
      saveAndSync();
      if (window.DuoSound) window.DuoSound.correct();
      if (res.applied.length) {
        if (window.LinalgPet) {
          const kRes = window.LinalgPet.grantKnowledge(25, "提炼并沉淀 AI 认知记忆");
          if (window.LinalgPetUI) window.LinalgPetUI.notifyKnowledgeGain(kRes);
        }
        const desc = res.applied.map(x => `${x.op === "REINFORCE" ? "强化×" + x.memory.reinforceCount : x.op === "UPDATE" ? "更新" : "新增"}「${x.memory.summary.slice(0, 18)}…」`).join("；");
        if (host && host.showToast) host.showToast(`🧠 已沉淀 ${res.applied.length} 条 Memory（学识 +25）：${desc}`);
      } else {
        if (host && host.showToast) host.showToast("✓ 已更新对话摘要（本轮无新增独立踩坑点）");
      }
    } catch (err) {
      if (host && host.showToast) host.showToast(`❌ 提炼失败：${err.message || err}`);
    } finally {
      tutorIsExtracting = false;
      renderTutorModal();
    }
  }

  // ==================== 5. 「⚙️ BYOK AI 接口设置」弹窗 ====================
  function openAiConfigModal() {
    const modal = document.getElementById("aiConfigModal");
    if (!modal) return;
    const TUTOR = getTutor();
    const cfg = TUTOR.loadConfig();

    const presetSel = document.getElementById("aiCfgProvider");
    if (presetSel && !presetSel.options.length) {
      TUTOR.PRESETS.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name;
        presetSel.appendChild(opt);
      });
    }
    if (presetSel) presetSel.value = cfg.provider || "zhipu";
    document.getElementById("aiCfgBaseUrl").value = cfg.baseUrl || "";
    document.getElementById("aiCfgApiKey").value = cfg.apiKey || "";
    document.getElementById("aiCfgModel").value = cfg.model || "";
    document.getElementById("aiCfgSocratic").checked = cfg.socraticDefault !== false;
    document.getElementById("aiCfgSmartPaste").value = "";
    syncProviderHint();
    setCfgTestStatus(cfg.lastTestedOk ? "🟢 上次连通测试通过" : "填写完成后可点「测试连接」验证", cfg.lastTestedOk ? "ok" : "");
    modal.classList.remove("hidden");
  }

  function closeAiConfigModal() {
    const modal = document.getElementById("aiConfigModal");
    if (modal) modal.classList.add("hidden");
  }

  function syncProviderHint() {
    const TUTOR = getTutor();
    const pid = document.getElementById("aiCfgProvider").value;
    const p = TUTOR.PRESET_MAP[pid];
    const hintEl = document.getElementById("aiCfgProviderHint");
    if (hintEl && p) {
      hintEl.innerHTML = `<strong>获取方式：</strong>${esc(p.keyHint)}<br/><span style="color:var(--text-muted);">${esc(p.note)}</span>`;
    }
  }

  function setCfgTestStatus(text, kind) {
    const el = document.getElementById("aiCfgTestStatus");
    if (!el) return;
    el.textContent = text;
    el.className = `ai-cfg-status ${kind || ""}`;
  }

  // ==================== 5.5 「🎭 定制 AI 学习伴侣 & 三视图提示词」工作台 ====================
  function openCompanionModal(opts = {}) {
    const modal = document.getElementById("aiCompanionModal");
    if (!modal) return;
    if (opts.subject) setActiveHost(opts.subject);
    const subj = activeSubject || "linalg";
    const state = getState(subj);
    const MEM = getMem();
    const store = MEM.ensureStore(state, subj);
    const comp = store.companion || MEM.createDefaultCompanion(subj);
    const ctxOpts = comp.contextOptions || {};

    // 按当前学科动态切换「第二视图」标题（线代：大邮整卷视图 / 数分：备考专项视图）
    const examTabBtn = document.querySelector('#compViewTabs [data-comp-view="exam"]');
    if (examTabBtn) examTabBtn.textContent = subj === "mathan" ? "🎓 备考专项视图" : "📝 大邮整卷视图";
    const prevExamOpt = document.querySelector('#compPrevView option[value="exam"]');
    if (prevExamOpt) prevExamOpt.textContent = subj === "mathan" ? "🎓 备考专项视图" : "📝 大邮整卷视图";

    compActiveViewTab = opts.viewKind || tutorViewKind || "ladder";
    compViewDraft = {
      ladder: (comp.viewPrompts && comp.viewPrompts.ladder) || "",
      exam: (comp.viewPrompts && comp.viewPrompts.exam) || "",
      review: (comp.viewPrompts && comp.viewPrompts.review) || ""
    };

    document.getElementById("compNameInput").value = comp.name || "大肥鱼";
    document.getElementById("compDefaultMode").value = comp.defaultMode || "teacher";
    document.getElementById("compPersonaInput").value = comp.personaPrompt || "";
    document.getElementById("compSelfInput").value = comp.selfPrompt || "";
    document.getElementById("compTeacherPromptInput").value = (comp.modePrompts && comp.modePrompts.teacher) || "";
    document.getElementById("compExpandPromptInput").value = (comp.modePrompts && comp.modePrompts.expand) || "";

    const hist = ctxOpts.historyLimit != null ? Number(ctxOpts.historyLimit) : 60;
    const histSliderVal = (hist <= 0 || hist >= 120) ? 120 : Math.max(20, Math.min(120, hist));
    document.getElementById("compHistRange").value = String(histSliderVal);
    document.getElementById("compHistVal").textContent = histSliderVal >= 120 ? "不限（全部对话）" : `${histSliderVal} 条`;
    document.getElementById("compMaxTokTeacher").value = String(ctxOpts.maxTokensTeacher != null ? ctxOpts.maxTokensTeacher : 0);
    document.getElementById("compMaxTokExpand").value = String(ctxOpts.maxTokensExpand != null ? ctxOpts.maxTokensExpand : 0);
    document.getElementById("compInjAns").checked = ctxOpts.injectAnswerRef !== false;
    document.getElementById("compInjMem").checked = ctxOpts.injectMemories !== false;
    document.getElementById("compInjWrong").checked = ctxOpts.injectWrongChoice !== false;

    syncCompViewTabUI();

    document.getElementById("compPrevView").value = compActiveViewTab;
    document.getElementById("compPrevMode").value = opts.mode || tutorMode || comp.defaultMode || "teacher";
    const prevDet = document.getElementById("compPromptPreviewDetails");
    if (prevDet) prevDet.open = !!opts.openPreview;
    refreshCompanionPromptPreview();

    modal.classList.remove("hidden");
  }

  function closeCompanionModal() {
    const modal = document.getElementById("aiCompanionModal");
    if (modal) modal.classList.add("hidden");
  }

  function syncCompViewTabUI() {
    document.querySelectorAll("#compViewTabs .exam-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.compView === compActiveViewTab);
    });
    const ta = document.getElementById("compViewPromptInput");
    if (ta) ta.value = compViewDraft[compActiveViewTab] || "";
  }

  function readCompanionForm() {
    const ta = document.getElementById("compViewPromptInput");
    if (ta) compViewDraft[compActiveViewTab] = ta.value;
    const rawDefMode = document.getElementById("compDefaultMode").value;
    return {
      name: (document.getElementById("compNameInput").value || "").trim() || "大肥鱼",
      defaultMode: ["pure", "teacher", "expand"].includes(rawDefMode) ? rawDefMode : "teacher",
      personaPrompt: (document.getElementById("compPersonaInput").value || "").trim(),
      selfPrompt: (document.getElementById("compSelfInput").value || "").trim(),
      viewPrompts: {
        ladder: (compViewDraft.ladder || "").trim(),
        exam: (compViewDraft.exam || "").trim(),
        review: (compViewDraft.review || "").trim()
      },
      modePrompts: {
        teacher: (document.getElementById("compTeacherPromptInput").value || "").trim(),
        expand: (document.getElementById("compExpandPromptInput").value || "").trim()
      },
      contextOptions: {
        historyLimit: Number(document.getElementById("compHistRange").value) || 60,
        maxTokensTeacher: Number(document.getElementById("compMaxTokTeacher").value || 0),
        maxTokensExpand: Number(document.getElementById("compMaxTokExpand").value || 0),
        injectAnswerRef: document.getElementById("compInjAns").checked,
        injectMemories: document.getElementById("compInjMem").checked,
        injectWrongChoice: document.getElementById("compInjWrong").checked
      }
    };
  }

  // 解析导入的 Markdown 或 JSON 三视图 / 伴侣提示词包
  function applyImportedCompanionFile(text, filename) {
    const raw = String(text || "").trim();
    if (!raw) return null;
    const isJson = /\.json$/i.test(filename || "") || (raw.startsWith("{") && raw.endsWith("}"));
    const updatedKeys = [];

    if (isJson) {
      const parsed = JSON.parse(raw);
      const src = (parsed && parsed.companion && typeof parsed.companion === "object") ? parsed.companion : parsed;
      if (!src || typeof src !== "object") throw new Error("JSON 结构无法识别");

      if (src.name) { document.getElementById("compNameInput").value = String(src.name); updatedKeys.push("昵称"); }
      if (["pure", "teacher", "expand"].includes(src.defaultMode)) {
        document.getElementById("compDefaultMode").value = src.defaultMode;
      }
      if (typeof src.personaPrompt === "string") { document.getElementById("compPersonaInput").value = src.personaPrompt; updatedKeys.push("伴侣人设"); }
      if (typeof src.selfPrompt === "string") { document.getElementById("compSelfInput").value = src.selfPrompt; updatedKeys.push("自我提示词"); }

      const vp = (src.viewPrompts && typeof src.viewPrompts === "object") ? src.viewPrompts : src;
      ["ladder", "exam", "review"].forEach(k => {
        if (typeof vp[k] === "string") {
          compViewDraft[k] = vp[k];
          updatedKeys.push(getViewLabel(k));
        }
      });
      if (src.modePrompts && typeof src.modePrompts === "object") {
        if (typeof src.modePrompts.teacher === "string") { document.getElementById("compTeacherPromptInput").value = src.modePrompts.teacher; updatedKeys.push("教师模式"); }
        if (typeof src.modePrompts.expand === "string") { document.getElementById("compExpandPromptInput").value = src.modePrompts.expand; updatedKeys.push("拓展模式"); }
      }
      if (src.contextOptions && typeof src.contextOptions === "object") {
        const co = src.contextOptions;
        if (co.historyLimit != null) {
          const v = (Number(co.historyLimit) <= 0 || Number(co.historyLimit) >= 120) ? 120 : Number(co.historyLimit);
          document.getElementById("compHistRange").value = String(v);
          document.getElementById("compHistVal").textContent = v >= 120 ? "不限（全部对话）" : `${v} 条`;
        }
        if (co.maxTokensTeacher) document.getElementById("compMaxTokTeacher").value = String(co.maxTokensTeacher);
        if (co.maxTokensExpand) document.getElementById("compMaxTokExpand").value = String(co.maxTokensExpand);
        if (typeof co.injectAnswerRef === "boolean") document.getElementById("compInjAns").checked = co.injectAnswerRef;
        if (typeof co.injectMemories === "boolean") document.getElementById("compInjMem").checked = co.injectMemories;
        if (typeof co.injectWrongChoice === "boolean") document.getElementById("compInjWrong").checked = co.injectWrongChoice;
      }
    } else {
      // 按 Markdown 二级/一级标题智能分节导入（支持 ## 天梯视图 / ## 整卷视图 / ## 错题与记忆库视图 / ## 伴侣人设 / ## 关于我 / ## 教师模式 / ## 拓展模式）
      const sections = raw.split(/\r?\n(?=#{1,3}\s+)/);
      sections.forEach(sec => {
        const m = sec.match(/^#{1,3}\s+([^\r\n]+)\r?\n?([\s\S]*)$/);
        if (!m) return;
        const head = m[1].trim();
        const body = m[2].trim();
        if (!body) return;
        if (/天梯|闯关|ladder/i.test(head)) { compViewDraft.ladder = body; updatedKeys.push("天梯视图"); }
        else if (/整卷|考场|真题|exam/i.test(head)) { compViewDraft.exam = body; updatedKeys.push("整卷视图"); }
        else if (/错题|记忆|复盘|review/i.test(head)) { compViewDraft.review = body; updatedKeys.push("错题记忆视图"); }
        else if (/伴侣|人设|角色|persona/i.test(head)) { document.getElementById("compPersonaInput").value = body; updatedKeys.push("伴侣人设"); }
        else if (/关于我|自我|学生|self/i.test(head)) { document.getElementById("compSelfInput").value = body; updatedKeys.push("自我提示词"); }
        else if (/教师|teacher/i.test(head)) { document.getElementById("compTeacherPromptInput").value = body; updatedKeys.push("教师模式"); }
        else if (/拓展|延伸|expand/i.test(head)) { document.getElementById("compExpandPromptInput").value = body; updatedKeys.push("拓展模式"); }
      });
      // 如果整个 md/txt 没有分节标题，则直接导入到当前选中的视图
      if (!updatedKeys.length) {
        compViewDraft[compActiveViewTab] = raw;
        updatedKeys.push(getViewLabel(compActiveViewTab));
      }
    }

    syncCompViewTabUI();
    refreshCompanionPromptPreview();
    return updatedKeys;
  }

  function refreshCompanionPromptPreview() {
    const box = document.getElementById("compPromptPreviewBox");
    const TUTOR = getTutor();
    const subj = activeSubject || "linalg";
    const state = getState(subj);
    if (!box || !TUTOR || !state) return;
    const draftComp = readCompanionForm();
    const tempState = {
      ...state,
      aiMemory: {
        ...(state.aiMemory || {}),
        subject: subj,
        companion: draftComp
      }
    };
    const defaultSample = subj === "mathan"
      ? {
          qid: "sample-ma-q",
          subject: "mathan",
          title: "示例题目 · 等价无穷小与泰勒求极限",
          prompt: "求极限 lim_{x→0} (e^x − 1 − x) / x²。",
          kpIds: ["kp-1-2"],
          patternTags: ["ma-pat-equiv"]
        }
      : {
          qid: "sample-q",
          subject: "linalg",
          title: "示例题目 · 实对称矩阵正交对角化",
          prompt: "设实对称矩阵 A 的特征值为 1, 1, 4，求正交矩阵 Q 使 QᵀAQ 为对角阵。",
          kpIds: ["kp-eig-sym"],
          patternTags: ["pat-orth-gs"]
        };
    const sampleCtx = tutorCtx || defaultSample;
    const pvView = document.getElementById("compPrevView").value;
    const pvMode = document.getElementById("compPrevMode").value;
    box.textContent = TUTOR.buildTutorSystemPrompt(tempState, sampleCtx, {
      subject: subj,
      viewKind: pvView,
      mode: pvMode,
      spoilerFree: pvMode === "teacher" && tutorSpoilerFree
    });
  }

  // ==================== 6. 「✏️ 编辑 / 新增一条 Memory」弹窗 ====================
  function openMemoryEditModal(memId, prefill = null) {
    const modal = document.getElementById("memoryEditModal");
    if (!modal) return;
    const subj = activeSubject || "linalg";
    const state = getState(subj);
    const MEM = getMem();
    const TAGS = getTags(subj);
    const KP = getKpCatalog(subj);
    const store = MEM.ensureStore(state, subj);

    // 按当前学科动态重建知识点与套路下拉（切换线代 ↔ 数分时自动刷新选项）
    const kpSel = document.getElementById("memEditKp");
    if (kpSel && kpSel.dataset.subject !== subj && KP) {
      kpSel.innerHTML = "";
      const noneOpt = document.createElement("option");
      noneOpt.value = "";
      noneOpt.textContent = "（通用 / 不指定细分考点）";
      kpSel.appendChild(noneOpt);
      (KP.ITEMS || []).forEach(it => {
        const opt = document.createElement("option");
        opt.value = it.id;
        opt.textContent = `${it.name}`;
        kpSel.appendChild(opt);
      });
      kpSel.dataset.subject = subj;
    }
    const patSel = document.getElementById("memEditPat");
    if (patSel && patSel.dataset.subject !== subj && TAGS) {
      patSel.innerHTML = "";
      const noneOpt = document.createElement("option");
      noneOpt.value = "";
      noneOpt.textContent = "（不指定跨章节套路）";
      patSel.appendChild(noneOpt);
      (TAGS.PATTERN_TAGS || []).forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = `${p.icon} ${p.name}`;
        patSel.appendChild(opt);
      });
      patSel.dataset.subject = subj;
    }

    editingMemoryId = memId || null;
    editingMemoryPrefillQid = (prefill && prefill.qid) || "";
    const existing = memId ? store.memories.find(m => m.id === memId) : null;
    const src = existing || prefill || {};
    document.getElementById("memEditModalTitle").textContent = existing ? "✏️ 编辑认知记忆" : (prefill ? "📌 钉选为长期认知记忆" : "⚡ 快速记录一条认知记忆");
    document.getElementById("memEditType").value = src.type || "pitfall";
    document.getElementById("memEditErrorType").value = src.errorType || "steps";
    document.getElementById("memEditKp").value = (src.kpIds && src.kpIds[0]) ? src.kpIds[0] : "";
    document.getElementById("memEditPat").value = (src.patternTags && src.patternTags[0]) ? src.patternTags[0] : "";
    document.getElementById("memEditSummary").value = src.summary || "";
    document.getElementById("memEditDetail").value = src.detail || "";
    modal.classList.remove("hidden");
  }

  function closeMemoryEditModal() {
    const modal = document.getElementById("memoryEditModal");
    if (modal) modal.classList.add("hidden");
    editingMemoryId = null;
    editingMemoryPrefillQid = "";
  }

  // ==================== 7. 初始化事件绑定（分学科容器绑定 + 共享弹窗一次性绑定） ====================
  function bindHostEvents(h) {
    if (!h || h._eventsBound) return;
    h._eventsBound = true;
    const subj = h.subject;

    document.querySelectorAll(`#${h.hubTabsId} .exam-tab`).forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        setActiveHost(subj);
        activeHubTab = btn.dataset.hubTab;
        renderMemoryHub(subj);
      });
    });

    const bindClick = (id, fn) => {
      const el = id ? document.getElementById(id) : null;
      if (el) {
        el.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          setActiveHost(subj);
          fn();
        });
      }
    };

    bindClick(h.hubConfigBtnId, () => openAiConfigModal());
    bindClick(h.sideCfgBtnId, () => openAiConfigModal());
    bindClick(h.mobAiBtnId, () => openAiConfigModal());
    bindClick(h.hubCompanionBtnId, () => openCompanionModal({ viewKind: "review", subject: subj }));
    bindClick(h.sideCompBtnId, () => openCompanionModal({ subject: subj }));
    bindClick(h.hubGenProfileBtnId, () => triggerGenerateDiagnosis(subj));
  }

  function bindSharedModalEvents() {
    if (sharedEventsBound) return;
    sharedEventsBound = true;

    // AI 答疑弹窗事件
    const tutorModal = document.getElementById("aiTutorModal");
    if (tutorModal) {
      document.getElementById("tutorCloseBtn").addEventListener("click", closeTutorModal);
      tutorModal.addEventListener("click", e => { if (e.target === tutorModal) closeTutorModal(); });
      document.getElementById("tutorConfigBtn").addEventListener("click", () => { if (window.DuoSound) window.DuoSound.click(); openAiConfigModal(); });
      document.getElementById("tutorOpenCompanionBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        openCompanionModal({ viewKind: tutorViewKind, mode: tutorMode });
      });
      document.getElementById("tutorInspectPromptBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        openCompanionModal({ viewKind: tutorViewKind, mode: tutorMode, openPreview: true });
      });
      const toggleQBtn = document.getElementById("tutorToggleQuestionBtn");
      if (toggleQBtn) {
        toggleQBtn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          tutorShowQuestion = !tutorShowQuestion;
          renderTutorModal();
        });
      }
      const collapseQBtn = document.getElementById("tutorQuestionCollapseBtn");
      if (collapseQBtn) {
        collapseQBtn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          tutorShowQuestion = false;
          renderTutorModal();
        });
      }
      document.getElementById("tutorFullscreenBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        tutorFullscreen = !tutorFullscreen;
        renderTutorModal();
      });

      document.querySelectorAll("#tutorModeSwitch .tutor-mode-seg").forEach(btn => {
        btn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          const m = ["pure", "teacher", "expand"].includes(btn.dataset.aiMode) ? btn.dataset.aiMode : "teacher";
          if (m === tutorMode) return;
          tutorMode = m;
          renderTutorModal();
          if (host && host.showToast) {
            const msg = m === "pure"
              ? "🫧 已切换为「纯净模式」：只发当前题目信息，零额外提示词"
              : (m === "expand"
                ? "🚀 已切换为「拓展模式」：AI 会主动延伸更多知识点与变式"
                : "👨‍🏫 已切换为「教师模式」：AI 将紧扣本题精讲");
            host.showToast(msg);
          }
        });
      });

      document.getElementById("tutorSpoilerToggleBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        tutorSpoilerFree = !tutorSpoilerFree;
        renderTutorModal();
      });

      document.getElementById("tutorSendBtn").addEventListener("click", () => {
        if (tutorIsStreaming && tutorAbortCtrl) {
          tutorAbortCtrl.abort();
        } else {
          sendTutorMessage();
        }
      });

      const tutorInp = document.getElementById("tutorInputBox");
      if (tutorInp) {
        tutorInp.addEventListener("keydown", e => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendTutorMessage();
          }
        });
      }

      document.getElementById("tutorExtractBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        runMemoryExtraction();
      });

      document.getElementById("tutorClearChatBtn").addEventListener("click", () => {
        if (!tutorCtx) return;
        if (window.DuoSound) window.DuoSound.click();
        getMem().deleteThread(getState(), tutorCtx.qid);
        saveAndSync();
        renderTutorModal();
        if (host && host.showToast) host.showToast("🗑 已清空本题对话记录（已提炼的长期 Memory 仍保留）");
      });
    }

    // 🎭 定制 AI 学习伴侣 & 三视图提示词弹窗事件
    const compModal = document.getElementById("aiCompanionModal");
    if (compModal) {
      document.getElementById("aiCompCloseBtn").addEventListener("click", closeCompanionModal);
      document.getElementById("aiCompCancelBtn").addEventListener("click", closeCompanionModal);
      compModal.addEventListener("click", e => { if (e.target === compModal) closeCompanionModal(); });

      document.querySelectorAll("#compViewTabs .exam-tab").forEach(btn => {
        btn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          const ta = document.getElementById("compViewPromptInput");
          if (ta) compViewDraft[compActiveViewTab] = ta.value;
          compActiveViewTab = btn.dataset.compView;
          syncCompViewTabUI();
          document.getElementById("compPrevView").value = compActiveViewTab;
          refreshCompanionPromptPreview();
        });
      });

      // 三视图单视图导入 (.md/.txt)
      const impViewBtn = document.getElementById("compImportViewBtn");
      const impViewFile = document.getElementById("compImportViewFile");
      if (impViewBtn && impViewFile) {
        impViewBtn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          impViewFile.value = "";
          impViewFile.click();
        });
        impViewFile.addEventListener("change", e => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = () => {
            const content = String(reader.result || "").trim();
            if (!content) return;
            compViewDraft[compActiveViewTab] = content;
            syncCompViewTabUI();
            refreshCompanionPromptPreview();
            if (window.DuoSound) window.DuoSound.correct();
            if (host && host.showToast) host.showToast(`📂 已导入到「${getViewLabel(compActiveViewTab)}」！（记得点底部保存）`);
          };
          reader.readAsText(f, "utf-8");
        });
      }

      // 整套三视图/伴侣提示词包导入 (.json / .md)
      const impAllBtn = document.getElementById("compImportAllBtn");
      const impAllFile = document.getElementById("compImportAllFile");
      if (impAllBtn && impAllFile) {
        impAllBtn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          impAllFile.value = "";
          impAllFile.click();
        });
        impAllFile.addEventListener("change", e => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const keys = applyImportedCompanionFile(String(reader.result || ""), f.name);
              if (window.DuoSound) window.DuoSound.correct();
              if (host && host.showToast) host.showToast(`📥 已成功导入：${(keys || []).join("、")}！（点保存立即生效）`);
            } catch (err) {
              if (host && host.showToast) host.showToast(`❌ 导入失败：${err.message || "文件格式不支持"}`);
            }
          };
          reader.readAsText(f, "utf-8");
        });
      }

      // 导出当前伴侣与三视图配置 (.json，不含 API Key)
      const expAllBtn = document.getElementById("compExportAllBtn");
      if (expAllBtn) {
        expAllBtn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          const payload = {
            app: "under-the-matrix-companion",
            version: 1,
            exportedAt: new Date().toISOString(),
            companion: readCompanionForm()
          };
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `ai-companion-3views-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          if (host && host.showToast) host.showToast("📤 已导出伴侣与三视图提示词配置（不含 API Key）！");
        });
      }

      const histRange = document.getElementById("compHistRange");
      if (histRange) {
        histRange.addEventListener("input", () => {
          const v = Number(histRange.value);
          document.getElementById("compHistVal").textContent = v >= 120 ? "不限（全部对话）" : `${v} 条`;
        });
      }

      ["compPrevView", "compPrevMode"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", refreshCompanionPromptPreview);
      });
      document.getElementById("compRefreshPreviewBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        refreshCompanionPromptPreview();
      });

      document.getElementById("aiCompResetBtn").addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        const subj = activeSubject || "linalg";
        const def = getMem().createDefaultCompanion(subj);
        const store = getMem().ensureStore(getState(subj), subj);
        store.companion = def;
        saveAndSync(subj);
        openCompanionModal({ viewKind: compActiveViewTab, subject: subj });
        if (tutorCtx) renderTutorModal();
        if (host && host.showToast) host.showToast("↩ 已恢复默认伴侣人设与三视图提示词");
      });

      document.getElementById("aiCompSaveBtn").addEventListener("click", () => {
        const subj = activeSubject || "linalg";
        const nextComp = readCompanionForm();
        const store = getMem().ensureStore(getState(subj), subj);
        store.companion = nextComp;
        if (nextComp.selfPrompt) store.profile.preferredStyle = nextComp.selfPrompt;
        saveAndSync(subj);
        closeCompanionModal();
        if (tutorCtx) renderTutorModal();
        renderMemoryHub(subj);
        if (window.DuoSound) window.DuoSound.correct();
        if (host && host.showToast) host.showToast(`🎭 已保存专属 AI 伴侣「${nextComp.name}」与三视图提示词！`);
      });
    }

    // BYOK 配置弹窗事件
    const cfgModal = document.getElementById("aiConfigModal");
    if (cfgModal) {
      document.getElementById("aiCfgCloseBtn").addEventListener("click", closeAiConfigModal);
      cfgModal.addEventListener("click", e => { if (e.target === cfgModal) closeAiConfigModal(); });

      document.getElementById("aiCfgProvider").addEventListener("change", e => {
        const p = getTutor().PRESET_MAP[e.target.value];
        if (p && p.id !== "custom") {
          document.getElementById("aiCfgBaseUrl").value = p.baseUrl;
          document.getElementById("aiCfgModel").value = p.model;
        }
        syncProviderHint();
      });

      document.getElementById("aiCfgToggleKeyVis").addEventListener("click", () => {
        const inp = document.getElementById("aiCfgApiKey");
        const isPw = inp.type === "password";
        inp.type = isPw ? "text" : "password";
        document.getElementById("aiCfgToggleKeyVis").textContent = isPw ? "🙈" : "👁️";
      });

      document.getElementById("aiCfgCopyGuidePromptBtn").addEventListener("click", () => {
        copyToClipboard(
          getTutor().SETUP_ASSISTANT_PROMPT,
          "📋 已复制「Agent / AI 代办操作手册」！发给本地 Agent 会优先读环境变量，发给聊天 AI 会避开脱敏 Key 坑 ✨"
        );
      });

      document.getElementById("aiCfgParsePasteBtn").addEventListener("click", () => {
        const TUTOR = getTutor();
        const raw = document.getElementById("aiCfgSmartPaste").value;
        const parsed = TUTOR.parsePastedConfig(raw);
        if (!parsed) {
          setCfgTestStatus("⚠️ 未识别到接口地址或 Key，请确认粘贴了配置三行", "err");
          return;
        }
        if (parsed.provider) document.getElementById("aiCfgProvider").value = parsed.provider;
        if (parsed.baseUrl) document.getElementById("aiCfgBaseUrl").value = parsed.baseUrl;
        if (parsed.apiKey) document.getElementById("aiCfgApiKey").value = parsed.apiKey;
        if (parsed.model) document.getElementById("aiCfgModel").value = parsed.model;
        syncProviderHint();
        if (parsed.maskedKeyDetected) {
          setCfgTestStatus(`⚠️ ${TUTOR.MASKED_KEY_HINT}`, "err");
          return;
        }
        const found = [parsed.baseUrl && "地址", parsed.apiKey && "Key", parsed.model && "模型名"].filter(Boolean).join("、");
        setCfgTestStatus(`✨ 已自动填入：${found}！请核对后点「测试连接」或「保存」`, "ok");
      });

      const readFormCfg = () => ({
        provider: document.getElementById("aiCfgProvider").value,
        baseUrl: document.getElementById("aiCfgBaseUrl").value.trim(),
        apiKey: document.getElementById("aiCfgApiKey").value.trim(),
        model: document.getElementById("aiCfgModel").value.trim(),
        socraticDefault: document.getElementById("aiCfgSocratic").checked
      });

      document.getElementById("aiCfgTestBtn").addEventListener("click", async () => {
        const TUTOR = getTutor();
        const cfg = readFormCfg();
        if (!cfg.baseUrl || !cfg.model) {
          setCfgTestStatus("⚠️ 请先填写 Base URL 与模型名", "err");
          return;
        }
        if (TUTOR.isMaskedApiKey(cfg.apiKey)) {
          setCfgTestStatus(`⚠️ ${TUTOR.MASKED_KEY_HINT}`, "err");
          return;
        }
        setCfgTestStatus("⏳ 正在直连你的 AI 接口测试…", "");
        try {
          const reply = await TUTOR.testConnection(cfg);
          syncAiStatusBadges();
          setCfgTestStatus(`🟢 连接成功！（回复：${String(reply || "OK").slice(0, 24)}）配置已自动保存，刷新页面后仍在`, "ok");
          if (window.DuoSound) window.DuoSound.correct();
          if (tutorCtx) renderTutorModal();
          renderMemoryHub();
        } catch (err) {
          setCfgTestStatus(`❌ ${err.message || err}`, "err");
        }
      });

      document.getElementById("aiCfgSaveBtn").addEventListener("click", () => {
        const TUTOR = getTutor();
        const cfg = readFormCfg();
        if (TUTOR.isMaskedApiKey(cfg.apiKey)) {
          setCfgTestStatus(`⚠️ ${TUTOR.MASKED_KEY_HINT}`, "err");
          if (host && host.showToast) host.showToast("⚠️ 不能保存含 **** 的脱敏 Key，请删旧重建并立刻复制完整 Key！");
          return;
        }
        TUTOR.saveConfig(cfg);
        syncAiStatusBadges();
        closeAiConfigModal();
        if (tutorCtx) renderTutorModal();
        renderMemoryHub();
        if (host && host.showToast) host.showToast("💾 AI 接口配置已自动保存在当前浏览器（刷新页面后仍在）！");
      });

      document.getElementById("aiCfgClearBtn").addEventListener("click", () => {
        getTutor().clearConfig();
        syncAiStatusBadges();
        closeAiConfigModal();
        if (tutorCtx) renderTutorModal();
        renderMemoryHub();
        if (host && host.showToast) host.showToast("🗑 已清除本机保存的 API Key");
      });
    }

    // 记忆编辑弹窗事件
    const editModal = document.getElementById("memoryEditModal");
    if (editModal) {
      document.getElementById("memEditCloseBtn").addEventListener("click", closeMemoryEditModal);
      editModal.addEventListener("click", e => { if (e.target === editModal) closeMemoryEditModal(); });
      document.getElementById("memEditSaveBtn").addEventListener("click", () => {
        const summary = (document.getElementById("memEditSummary").value || "").trim();
        if (!summary) {
          if (host && host.showToast) host.showToast("记忆内容不能为空");
          return;
        }
        const state = getState();
        const MEM = getMem();
        const kpVal = document.getElementById("memEditKp").value;
        const patVal = document.getElementById("memEditPat").value;
        const payload = {
          type: document.getElementById("memEditType").value,
          errorType: document.getElementById("memEditErrorType").value,
          kpIds: kpVal ? [kpVal] : [],
          patternTags: patVal ? [patVal] : [],
          summary,
          detail: (document.getElementById("memEditDetail").value || "").trim()
        };
        if (editingMemoryId) {
          MEM.updateMemoryById(state, editingMemoryId, payload);
        } else {
          MEM.addOrMergeMemory(state, { ...payload, qid: editingMemoryPrefillQid || "", origin: editingMemoryPrefillQid ? "pinned_chat" : "manual" });
        }
        saveAndSync();
        closeMemoryEditModal();
        if (tutorCtx) renderTutorModal();
        renderMemoryHub();
        if (window.DuoSound) window.DuoSound.correct();
        if (host && host.showToast) host.showToast(editingMemoryId ? "✏️ 记忆已更新" : "🧠 已存入长期记忆！下次遇同类题将防剧透提醒");
      });
    }
  }

  function registerHost(subject, bridge) {
    const subj = subject === "mathan" ? "mathan" : "linalg";
    const merged = { ...(DEFAULT_DOM_IDS[subj] || DEFAULT_DOM_IDS.linalg), ...(bridge || {}), subject: subj };
    hosts[subj] = merged;
    if (!host) {
      activeSubject = subj;
      host = merged;
    }
    bindSharedModalEvents();
    bindHostEvents(merged);
    syncAiStatusBadges();
    updateNavBadge(subj);
  }

  function init(bridge) {
    registerHost("linalg", bridge);
    setActiveHost("linalg");
  }

  function closeAllModals() {
    closeTutorModal();
    closeAiConfigModal();
    closeCompanionModal();
    closeMemoryEditModal();
  }

  function hasOpenModal() {
    return ["aiTutorModal", "aiConfigModal", "aiCompanionModal", "memoryEditModal"].some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains("hidden");
    });
  }

  return {
    init,
    registerHost,
    setActiveHost,
    getActiveSubject: () => activeSubject,
    updateNavBadge,
    syncAiStatusBadges,
    renderMemoryHub,
    renderLessonRecall,
    renderExamItemRecallHtml,
    bindExamRecallToggles,
    renderInlineMemoryBlock,
    openTutorForQuestion,
    closeTutorModal,
    openAiConfigModal,
    closeAiConfigModal,
    openCompanionModal,
    closeCompanionModal,
    openMemoryEditModal,
    closeMemoryEditModal,
    triggerGenerateDiagnosis,
    closeAllModals,
    hasOpenModal
  };
})();
