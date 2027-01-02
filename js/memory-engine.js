// 矩阵之下 / 分析之下 · AI 记忆与学习画像核心引擎（L1 单题对话档案 + L2 长期认知 Memory + 客观学情埋点 + 防剧透规则召回）
// 学科无关内核：同时支持线性代数（linalg · 矩阵之下）与数学分析（mathan · 分析之下）
window.LearningMemory = (function () {
  const SCHEMA_VERSION = 2;

  function getSubjectEnv(subject = "linalg") {
    const isMathan = subject === "mathan";
    return {
      subject: isMathan ? "mathan" : "linalg",
      subjectName: isMathan ? "数学分析" : "线性代数",
      appTitle: isMathan ? "分析之下" : "矩阵之下",
      TAGS: isMathan ? window.MATHAN_TAGS : window.LINALG_TAGS,
      KP: isMathan ? window.MATHAN_KP_CATALOG : window.LINALG_KP_CATALOG,
      QUESTIONS: isMathan ? (window.MATHAN_QUESTIONS || {}) : (window.LINALG_QUESTIONS || {}),
      EXAMS: isMathan ? (window.MATHAN_BUPT_EXAMS || []) : (window.BUPT_EXAMS || []),
      defaultTotalKp: isMathan ? 46 : 64
    };
  }

  function resolveTagsForEnv(env, ctx) {
    if (!env || !env.TAGS) return { kpIds: [], primaryKpId: "", patternTags: [] };
    if (typeof env.TAGS.resolveTags === "function") return env.TAGS.resolveTags(ctx);
    if (typeof env.TAGS.resolveMathanTags === "function") return env.TAGS.resolveMathanTags(ctx);
    if (typeof env.TAGS.resolveLinalgTags === "function") return env.TAGS.resolveLinalgTags(ctx);
    return { kpIds: [], primaryKpId: "", patternTags: [] };
  }

  function createDefaultCompanion(subject = "linalg") {
    const isMathan = subject === "mathan";
    const subjName = isMathan ? "数学分析" : "线性代数";
    const appTitle = isMathan ? "分析之下" : "矩阵之下";
    return {
      name: "大肥鱼",
      personaPrompt: `你是「大肥鱼」，《${appTitle}》的${subjName}学习助手，表达简明自然、直指要点。`,
      selfPrompt: `回答尽量简洁清晰，直接抓住关键步骤和易错点，不要长篇大论。`,
      defaultMode: "teacher", // "pure" | "teacher"（只关注题） | "expand"（延伸拓展更多知识点）
      viewPrompts: isMathan
        ? {
            ladder: "【天梯视图】紧扣本关核心定义与计算方法讲透即可。",
            exam: "【备考专项视图】按考场得分步骤作答，点出关键前提条件或端点陷阱。",
            review: "【错题记忆视图】简明指出本题错因与防重踩要点。"
          }
        : {
            ladder: "【天梯视图】紧扣本关核心概念与最直接解法讲透即可。",
            exam: "【整卷视图】按考场规范得分步骤简洁作答，点出高频扣分点。",
            review: "【错题记忆视图】简明指出本题错因与同类题防重踩要点。"
          },
      modePrompts: {
        teacher: "【教师模式】只讲本题最直接的解法与关键步骤，结论明确，不啰嗦、不重复验算。",
        expand: "【拓展模式】先简明讲清本题解法，再补充 1~2 个最相关的定理脉络、几何直觉或常见变式，层次清晰不堆砌。"
      },
      contextOptions: {
        historyLimit: 60, // 60 条（30 轮问答）；设为 120 表示不限（发送本题全部历史）
        maxTokensTeacher: 0, // 0 = 不限制，跟随模型默认上限（如 DeepSeek 8K/64K）
        maxTokensExpand: 0,
        injectAnswerRef: true,
        injectMemories: true,
        injectWrongChoice: true
      }
    };
  }

  function createEmptyMemoryStore(subject = "linalg") {
    return {
      version: SCHEMA_VERSION,
      subject,
      memories: [], // L2 长期认知记忆（pitfall / aha / strategy）
      threads: {},  // L1 单题 AI 对话记录 { [qid]: { qid, source, title, prompt, kpIds, patternTags, summary, messages, updatedAt } }
      signals: {
        kpStats: {},      // { [kpId]: { attempts, correct, wrong, hintOpened, aiAsked, recentStreak, lastWrongAt } }
        patternStats: {}, // { [patId]: { correct, wrong, aiAsked } }
        wrongChoices: {}  // { [qid]: { pickedText, count, ts } }
      },
      profile: {
        goal: subject === "linalg" ? "北邮《线性代数》期末高分冲刺" : "北邮《数学分析》期末冲刺",
        preferredStyle: "先用直观/反例点破核心，再给考场规范得分步骤，言简意赅不废话",
        aiDiagnosis: null, // { generatedAt, headline, overview, strengths, rootCauses, sprintPlan, customDrills, rawMarkdown }
        updatedAt: 0
      },
      companion: createDefaultCompanion(subject),
      migratedLegacyNotes: false
    };
  }

  function ensureStore(appState, subject) {
    const resolvedSubject = subject || (appState && appState.aiMemory && appState.aiMemory.subject) || "linalg";
    if (!appState) return createEmptyMemoryStore(resolvedSubject);
    if (!appState.aiMemory || typeof appState.aiMemory !== "object") {
      appState.aiMemory = createEmptyMemoryStore(resolvedSubject);
    }
    const store = appState.aiMemory;
    const subj = store.subject || resolvedSubject;
    if (!Array.isArray(store.memories)) store.memories = [];
    if (!store.threads || typeof store.threads !== "object") store.threads = {};
    if (!store.signals || typeof store.signals !== "object") {
      store.signals = { kpStats: {}, patternStats: {}, wrongChoices: {} };
    }
    if (!store.signals.kpStats) store.signals.kpStats = {};
    if (!store.signals.patternStats) store.signals.patternStats = {};
    if (!store.signals.wrongChoices) store.signals.wrongChoices = {};
    if (!store.profile || typeof store.profile !== "object") {
      store.profile = createEmptyMemoryStore(subj).profile;
    }
    const defComp = createDefaultCompanion(subj);
    if (!store.companion || typeof store.companion !== "object") {
      store.companion = defComp;
    } else {
      store.companion = {
        ...defComp,
        ...store.companion,
        viewPrompts: { ...defComp.viewPrompts, ...(store.companion.viewPrompts || {}) },
        modePrompts: { ...defComp.modePrompts, ...(store.companion.modePrompts || {}) },
        contextOptions: { ...defComp.contextOptions, ...(store.companion.contextOptions || {}) }
      };
    }
    // 一次性平滑迁移：把旧版默认 2048 / 3072 / 6144 升级为 0（不限制，跟随模型默认 8K/64K 上限）
    if (!store.migratedUnlimitedTokensV1) {
      const ctxOpts = store.companion.contextOptions || {};
      if (ctxOpts.maxTokensTeacher === 2048 || ctxOpts.maxTokensTeacher === 3072) {
        ctxOpts.maxTokensTeacher = 0;
      }
      if (ctxOpts.maxTokensExpand === 6144 || ctxOpts.maxTokensExpand === 4096) {
        ctxOpts.maxTokensExpand = 0;
      }
      store.companion.contextOptions = ctxOpts;
      store.migratedUnlimitedTokensV1 = true;
    }
    // 一次性平滑迁移：把旧版默认 24 条对话上下文升级为 60 条
    if (!store.migratedContextLimitV1) {
      const ctxOpts = store.companion.contextOptions || {};
      if (!ctxOpts.historyLimit || Number(ctxOpts.historyLimit) <= 24) {
        ctxOpts.historyLimit = 60;
      }
      store.companion.contextOptions = ctxOpts;
      store.migratedContextLimitV1 = true;
    }
    store.subject = subj;
    store.version = SCHEMA_VERSION;

    // 自动向下兼容迁移旧版手写 questionNotes（只执行一次，不删原字段）
    if (!store.migratedLegacyNotes && appState.questionNotes && typeof appState.questionNotes === "object") {
      const legacyEntries = Object.entries(appState.questionNotes).filter(
        ([, n]) => n && n.text && String(n.text).trim()
      );
      const env = getSubjectEnv(subj);
      legacyEntries.forEach(([qid, note]) => {
        const text = String(note.text).trim();
        const resolved = resolveTagsForEnv(env, {
          source: note.source || "ladder",
          levelId: note.levelId || "",
          prompt: note.prompt || "",
          tag: note.tag || ""
        });
        const memId = `mem_legacy_${qid}`;
        if (!store.memories.some(m => m.id === memId)) {
          store.memories.push({
            id: memId,
            type: "pitfall",
            errorType: "other",
            kpIds: resolved.kpIds,
            patternTags: resolved.patternTags,
            summary: text.length > 90 ? text.slice(0, 88) + "…" : text,
            detail: text.length > 90 ? text : "",
            reinforceCount: 1,
            consecutiveRight: 0,
            status: "active",
            origin: "legacy_note",
            evidenceQids: [qid],
            sourceThreadIds: [],
            createdAt: note.updatedAt || Date.now(),
            updatedAt: note.updatedAt || Date.now()
          });
        }
      });
      store.migratedLegacyNotes = true;
    }

    return store;
  }

  function genId(prefix = "mem") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function cleanMathText(text) {
    if (!text) return "";
    return String(text)
      .replace(/\[\[([^\]]+)\]\]/g, (_, inner) => `[ ${inner.replace(/;/g, " ; ")} ]`)
      .replace(/vec\(([^)]+)\)/g, (_, inner) => `(${inner})^T`)
      .replace(/display\(([^)]+)\)/g, "$1")
      .replace(/boxed\(([^)]+)\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  // ==================== 1. 客观行为信号采集（零手工摩擦） ====================
  function recordAttempt(appState, ctx) {
    const store = ensureStore(appState);
    const kpIds = (ctx && ctx.kpIds) || [];
    const patternTags = (ctx && ctx.patternTags) || [];
    const isCorrect = !!(ctx && ctx.isCorrect);
    const qid = ctx && ctx.qid;
    const now = Date.now();

    kpIds.forEach(kid => {
      const s = store.signals.kpStats[kid] || {
        attempts: 0,
        correct: 0,
        wrong: 0,
        hintOpened: 0,
        aiAsked: 0,
        recentStreak: 0,
        lastWrongAt: 0
      };
      s.attempts += 1;
      if (isCorrect) {
        s.correct += 1;
        s.recentStreak += 1;
      } else {
        s.wrong += 1;
        s.recentStreak = 0;
        s.lastWrongAt = now;
      }
      store.signals.kpStats[kid] = s;
    });

    patternTags.forEach(pid => {
      const ps = store.signals.patternStats[pid] || { correct: 0, wrong: 0, aiAsked: 0 };
      if (isCorrect) ps.correct += 1;
      else ps.wrong += 1;
      store.signals.patternStats[pid] = ps;
    });

    if (!isCorrect && qid && ctx.pickedText) {
      const prev = store.signals.wrongChoices[qid] || { count: 0 };
      store.signals.wrongChoices[qid] = {
        pickedText: String(ctx.pickedText).slice(0, 140),
        count: prev.count + 1,
        ts: now
      };
    }

    // 记忆毕业联动：同考点连续做对 3 次提示可毕业归档；若再错则重置连对计数
    const readyToGraduate = [];
    if (kpIds.length) {
      const kpSet = new Set(kpIds);
      store.memories.forEach(m => {
        if (m.status !== "active" || m.type !== "pitfall") return;
        const hitsKp = (m.kpIds || []).some(k => kpSet.has(k));
        if (!hitsKp) return;
        if (isCorrect) {
          m.consecutiveRight = (m.consecutiveRight || 0) + 1;
          if (m.consecutiveRight === 3) {
            readyToGraduate.push(m);
          }
        } else {
          m.consecutiveRight = 0;
          if (qid && !m.evidenceQids.includes(qid)) {
            m.evidenceQids.push(qid);
          }
        }
      });
    }

    return { readyToGraduate };
  }

  function recordHintOpened(appState, kpIds) {
    const store = ensureStore(appState);
    (kpIds || []).forEach(kid => {
      const s = store.signals.kpStats[kid] || {
        attempts: 0,
        correct: 0,
        wrong: 0,
        hintOpened: 0,
        aiAsked: 0,
        recentStreak: 0,
        lastWrongAt: 0
      };
      s.hintOpened += 1;
      store.signals.kpStats[kid] = s;
    });
  }

  function recordAiAsked(appState, kpIds, patternTags) {
    const store = ensureStore(appState);
    (kpIds || []).forEach(kid => {
      const s = store.signals.kpStats[kid] || {
        attempts: 0,
        correct: 0,
        wrong: 0,
        hintOpened: 0,
        aiAsked: 0,
        recentStreak: 0,
        lastWrongAt: 0
      };
      s.aiAsked += 1;
      store.signals.kpStats[kid] = s;
    });
    (patternTags || []).forEach(pid => {
      const ps = store.signals.patternStats[pid] || { correct: 0, wrong: 0, aiAsked: 0 };
      ps.aiAsked += 1;
      store.signals.patternStats[pid] = ps;
    });
  }

  // ==================== 2. 防剧透轻量规则召回（0ms，纯确定性打分，无神经网络） ====================
  function recallForQuestion(appState, ctx, opts = {}) {
    const store = ensureStore(appState);
    const { limit = 3, includeMastered = false } = opts;
    const targetKps = new Set((ctx && ctx.kpIds) || []);
    const targetPats = new Set((ctx && ctx.patternTags) || []);
    const qid = (ctx && ctx.qid) || "";
    const env = getSubjectEnv(store.subject);
    const TAGS = env.TAGS;

    const scored = [];
    const now = Date.now();

    for (const mem of store.memories) {
      if (!mem || !mem.summary) continue;
      if (!includeMastered && mem.status === "mastered") continue;

      let score = 0;
      const reasons = [];

      const isDirectEvidence = qid && (mem.evidenceQids || []).includes(qid);
      if (isDirectEvidence) {
        score += 4;
        reasons.push({ kind: "same_q", label: "本题历史记录" });
      }

      const matchedKps = (mem.kpIds || []).filter(k => targetKps.has(k));
      if (matchedKps.length) {
        score += 10 * matchedKps.length;
        matchedKps.slice(0, 2).forEach(k => {
          reasons.push({
            kind: "kp",
            id: k,
            label: `同考点 · ${TAGS ? TAGS.getKpName(k) : k}`
          });
        });
      }

      const matchedPats = (mem.patternTags || []).filter(p => targetPats.has(p));
      if (matchedPats.length) {
        score += 5 * matchedPats.length;
        matchedPats.slice(0, 1).forEach(p => {
          const info = TAGS ? TAGS.getPatternInfo(p) : null;
          reasons.push({
            kind: "pattern",
            id: p,
            label: `跨题同套路 · ${info ? info.name : p}`
          });
        });
      }

      if (score <= 0) continue;

      // 复发次数与类型加权
      const reinforce = Math.min(Number(mem.reinforceCount || 1), 6);
      score += reinforce * 2.5;
      if (mem.type === "pitfall") score += 2.2;
      else if (mem.type === "strategy") score += 1.0;
      else score += 0.5;

      // 轻微时间衰减（最近 7 天微加分）
      const ageDays = Math.max(0, (now - (mem.updatedAt || now)) / 86400000);
      score += Math.max(0, 1.5 - ageDays * 0.15);

      scored.push({
        memory: mem,
        score,
        isExactKp: matchedKps.length > 0,
        isSameQuestion: !!isDirectEvidence,
        reasons
      });
    }

    scored.sort((a, b) => b.score - a.score);
    return {
      items: scored.slice(0, limit),
      totalMatched: scored.length
    };
  }

  // ==================== 确定性同类错题召回（仅提示用户实际做错过的相同知识点/题型错题，零随机性） ====================
  function recallSimilarMistakes(appState, ctx, opts = {}) {
    const store = ensureStore(appState);
    const { limit = 4 } = opts;
    const subj = opts.subject || store.subject || "linalg";
    const env = getSubjectEnv(subj);
    const TAGS = env.TAGS;
    const qid = (ctx && ctx.qid) || "";

    const resolvedTarget = resolveTagsForEnv(env, ctx || {});
    const targetKp = (ctx && ctx.primaryKpId) || (ctx && Array.isArray(ctx.kpIds) && ctx.kpIds[0]) || resolvedTarget.primaryKpId || "";
    const typeLabel = targetKp && TAGS ? TAGS.getKpName(targetKp) : "";
    if (!targetKp) return { typeKey: "", typeLabel: "", items: [], totalMatched: 0 };

    const matched = [];
    const seen = new Set();
    const metaMap = (appState && appState.mistakeMeta) || {};
    const notesMap = (appState && appState.questionNotes) || {};
    const threads = (store && store.threads) || {};

    // 1. 扫描天梯错题（appState.mistakes）
    const qMap = env.QUESTIONS || {};
    const ladderIdx = {};
    Object.keys(qMap).forEach(lvId => {
      (qMap[lvId] || []).forEach(q => {
        if (q && q.id) ladderIdx[q.id] = { q, lvId };
      });
    });

    (appState && Array.isArray(appState.mistakes) ? appState.mistakes : []).forEach(mid => {
      if (!mid || mid === qid || seen.has(mid)) return;
      const hit = ladderIdx[mid];
      if (!hit) return;
      const t = resolveTagsForEnv(env, { source: "ladder", levelId: hit.lvId, ...hit.q });
      if (t.primaryKpId !== targetKp) return;
      seen.add(mid);
      const addedAt = Number((metaMap[mid] && metaMap[mid].addedAt) || 0);
      const th = threads[mid];
      const uNote = notesMap[mid] && String(notesMap[mid].text || "").trim();
      matched.push({
        qid: mid,
        source: "ladder",
        levelId: hit.lvId,
        title: `天梯 ${hit.lvId}`,
        prompt: hit.q.prompt || "",
        kpId: targetKp,
        kpName: typeLabel,
        addedAt,
        noteText: uNote || "",
        hasThread: !!(th && ((th.messages && th.messages.length) || th.summary))
      });
    });

    // 2. 扫描大邮整卷错题（appState.examMistakes）
    const examItemIdx = {};
    (env.EXAMS || []).forEach(ex => {
      (ex.items || []).forEach(it => {
        if (it && it.id) examItemIdx[it.id] = it;
      });
    });

    (appState && Array.isArray(appState.examMistakes) ? appState.examMistakes : []).forEach(m => {
      if (!m || !m.id || m.id === qid || seen.has(m.id)) return;
      const liveItem = examItemIdx[m.id] || null;
      const t = resolveTagsForEnv(env, {
        source: "exam",
        examId: m.examId,
        prompt: (liveItem && liveItem.prompt) || m.prompt,
        options: (liveItem && liveItem.options) || m.options || null,
        answer: (liveItem && liveItem.answer) || "",
        tag: m.category
      });
      if (!t.primaryKpId || t.primaryKpId !== targetKp) return;
      seen.add(m.id);
      const th = threads[m.id];
      const uNote = notesMap[m.id] && String(notesMap[m.id].text || "").trim();
      const customReason = m.reason && m.reason !== "主动标记错题" && m.reason !== "主动标记大题错题" ? String(m.reason).trim() : "";
      matched.push({
        qid: m.id,
        source: "exam",
        examId: m.examId || "",
        title: `${m.examTitle || "大邮整卷"} · ${m.no || ""}`,
        prompt: m.prompt || "",
        kpId: targetKp,
        kpName: typeLabel,
        addedAt: Number(m.addedAt || 0),
        reason: customReason,
        noteText: uNote || "",
        hasThread: !!(th && ((th.messages && th.messages.length) || th.summary))
      });
    });

    matched.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    return {
      typeKey: targetKp,
      typeLabel,
      items: matched.slice(0, limit),
      totalMatched: matched.length
    };
  }

  // ==================== 3. L1 对话档案 & L2 记忆 CRUD + AI 整合 ====================
  function getThread(appState, qid) {
    const store = ensureStore(appState);
    return (qid && store.threads[qid]) || null;
  }

  function upsertThread(appState, qid, patch) {
    const store = ensureStore(appState);
    if (!qid) return null;
    const prev = store.threads[qid] || {
      qid,
      source: "ladder",
      title: "",
      levelId: "",
      examId: "",
      prompt: "",
      kpIds: [],
      patternTags: [],
      summary: "",
      messages: [],
      extractedMemoryIds: [],
      updatedAt: Date.now()
    };
    const next = {
      ...prev,
      ...(patch || {}),
      qid,
      updatedAt: Date.now()
    };
    if (Array.isArray(next.messages) && next.messages.length > 40) {
      next.messages = next.messages.slice(-40);
    }
    store.threads[qid] = next;
    return next;
  }

  function deleteThread(appState, qid) {
    const store = ensureStore(appState);
    if (store.threads[qid]) {
      delete store.threads[qid];
      return true;
    }
    return false;
  }

  function addOrMergeMemory(appState, payload) {
    const store = ensureStore(appState);
    const summary = String((payload && payload.summary) || "").trim();
    if (!summary) return null;
    const now = Date.now();
    const type = ["pitfall", "aha", "strategy"].includes(payload.type) ? payload.type : "pitfall";
    const errorType = payload.errorType || "other";
    const kpIds = Array.isArray(payload.kpIds) ? [...new Set(payload.kpIds.filter(Boolean))] : [];
    const patternTags = Array.isArray(payload.patternTags) ? [...new Set(payload.patternTags.filter(Boolean))] : [];
    const evidenceQid = payload.qid || "";
    const threadId = payload.threadId || "";

    // 如果指定了 targetId，则直接更新/强化
    if (payload.targetId) {
      const target = store.memories.find(m => m.id === payload.targetId);
      if (target) {
        if (payload.action === "UPDATE" || payload.forceUpdateText) {
          target.summary = summary;
          if (payload.detail !== undefined) target.detail = String(payload.detail || "").trim();
          target.type = type;
          target.errorType = errorType;
        }
        target.reinforceCount = (target.reinforceCount || 1) + 1;
        target.consecutiveRight = 0;
        target.status = "active";
        target.kpIds = [...new Set([...(target.kpIds || []), ...kpIds])];
        target.patternTags = [...new Set([...(target.patternTags || []), ...patternTags])];
        if (evidenceQid && !target.evidenceQids.includes(evidenceQid)) target.evidenceQids.push(evidenceQid);
        if (threadId && !target.sourceThreadIds.includes(threadId)) target.sourceThreadIds.push(threadId);
        target.updatedAt = now;
        return { op: payload.action || "REINFORCE", memory: target };
      }
    }

    // 轻度文本去重：同 kpId 下高度相似的短句自动合并为 REINFORCE
    const norm = s => s.replace(/[\s，。！？、：；“”‘’（）().,!?:;]/g, "").toLowerCase();
    const newNorm = norm(summary);
    const dup = store.memories.find(m => {
      if (m.status === "mastered") return false;
      const sameKp = !kpIds.length || (m.kpIds || []).some(k => kpIds.includes(k));
      if (!sameKp) return false;
      const oldNorm = norm(m.summary || "");
      if (!oldNorm || !newNorm) return false;
      if (oldNorm === newNorm || oldNorm.includes(newNorm) || newNorm.includes(oldNorm)) return true;
      // 字符 bigram 重合度
      const bigrams = str => {
        const set = new Set();
        for (let i = 0; i < str.length - 1; i++) set.add(str.slice(i, i + 2));
        return set;
      };
      const a = bigrams(oldNorm);
      const b = bigrams(newNorm);
      if (!a.size || !b.size) return false;
      let inter = 0;
      a.forEach(g => { if (b.has(g)) inter += 1; });
      return inter / Math.min(a.size, b.size) >= 0.72;
    });

    if (dup) {
      dup.reinforceCount = (dup.reinforceCount || 1) + 1;
      dup.consecutiveRight = 0;
      dup.status = "active";
      dup.kpIds = [...new Set([...(dup.kpIds || []), ...kpIds])];
      dup.patternTags = [...new Set([...(dup.patternTags || []), ...patternTags])];
      if (evidenceQid && !dup.evidenceQids.includes(evidenceQid)) dup.evidenceQids.push(evidenceQid);
      if (threadId && !dup.sourceThreadIds.includes(threadId)) dup.sourceThreadIds.push(threadId);
      dup.updatedAt = now;
      return { op: "REINFORCE", memory: dup };
    }

    const created = {
      id: genId("mem"),
      type,
      errorType,
      kpIds,
      patternTags,
      summary,
      detail: String(payload.detail || "").trim(),
      reinforceCount: 1,
      consecutiveRight: 0,
      status: "active",
      origin: payload.origin || "ai_chat",
      evidenceQids: evidenceQid ? [evidenceQid] : [],
      sourceThreadIds: threadId ? [threadId] : [],
      createdAt: now,
      updatedAt: now
    };
    store.memories.unshift(created);
    return { op: "ADD", memory: created };
  }

  function applyConsolidationResult(appState, threadCtx, result) {
    const store = ensureStore(appState);
    const applied = [];
    const qid = threadCtx && threadCtx.qid;

    if (result && result.threadSummary && qid && store.threads[qid]) {
      store.threads[qid].summary = String(result.threadSummary).trim();
      store.threads[qid].updatedAt = Date.now();
    }

    const ops = (result && Array.isArray(result.operations)) ? result.operations : [];
    ops.forEach(op => {
      if (!op || op.action === "NOOP") return;
      const summary = String(op.summary || "").trim();
      if (!summary) return;
      const res = addOrMergeMemory(appState, {
        action: op.action || "ADD",
        targetId: op.targetId || "",
        type: op.type || "pitfall",
        errorType: op.errorType || "other",
        summary,
        detail: op.detail || "",
        kpIds: (Array.isArray(op.kpIds) && op.kpIds.length) ? op.kpIds : (threadCtx.kpIds || []),
        patternTags: (Array.isArray(op.patternTags) && op.patternTags.length) ? op.patternTags : (threadCtx.patternTags || []),
        qid,
        threadId: qid,
        origin: op.origin || "ai_chat"
      });
      if (res && res.memory) {
        applied.push(res);
        if (qid && store.threads[qid]) {
          const list = store.threads[qid].extractedMemoryIds || [];
          if (!list.includes(res.memory.id)) list.push(res.memory.id);
          store.threads[qid].extractedMemoryIds = list;
        }
      }
    });

    return applied;
  }

  function updateMemoryById(appState, id, patch) {
    const store = ensureStore(appState);
    const m = store.memories.find(x => x.id === id);
    if (!m) return null;
    Object.assign(m, patch || {}, { updatedAt: Date.now() });
    return m;
  }

  function toggleMemoryStatus(appState, id) {
    const store = ensureStore(appState);
    const m = store.memories.find(x => x.id === id);
    if (!m) return null;
    m.status = m.status === "mastered" ? "active" : "mastered";
    if (m.status === "active") m.consecutiveRight = 0;
    m.updatedAt = Date.now();
    return m;
  }

  function deleteMemoryById(appState, id) {
    const store = ensureStore(appState);
    const before = store.memories.length;
    store.memories = store.memories.filter(x => x.id !== id);
    return store.memories.length !== before;
  }

  function getQuestionMemories(appState, qid) {
    const store = ensureStore(appState);
    if (!qid) return [];
    return store.memories.filter(
      m => (m.evidenceQids || []).includes(qid) || (m.sourceThreadIds || []).includes(qid)
    );
  }

  function hasQuestionMemoryOrThread(appState, qid) {
    const store = ensureStore(appState);
    if (!qid) return false;
    if (store.threads[qid] && (store.threads[qid].messages || []).length > 0) return true;
    return store.memories.some(
      m => (m.evidenceQids || []).includes(qid) || (m.sourceThreadIds || []).includes(qid)
    );
  }

  // ==================== 4. 客观学习画像自动计算（零 API 立即可看） ====================
  function computeObjectiveProfile(appState) {
    const store = ensureStore(appState);
    const env = getSubjectEnv(store.subject);
    const KP = env.KP;
    const TAGS = env.TAGS;

    const kpScores = {}; // { [kpId]: { kpId, name, group, riskScore, wrong, attempts, hintOpened, aiAsked, activePitfalls, mistakeCount } }
    const ensureKpRow = kid => {
      if (!kid) return null;
      if (!kpScores[kid]) {
        const item = KP && KP.ITEM_MAP ? KP.ITEM_MAP[kid] : null;
        kpScores[kid] = {
          kpId: kid,
          name: item ? item.name : kid,
          group: item ? item.group : "",
          inBook: item ? !!item.inBook : false,
          riskScore: 0,
          wrong: 0,
          correct: 0,
          attempts: 0,
          hintOpened: 0,
          aiAsked: 0,
          activePitfalls: 0,
          mistakeCount: 0
        };
      }
      return kpScores[kid];
    };

    // 1) 来自行为埋点
    Object.entries(store.signals.kpStats || {}).forEach(([kid, st]) => {
      const r = ensureKpRow(kid);
      if (!r) return;
      r.attempts += st.attempts || 0;
      r.correct += st.correct || 0;
      r.wrong += st.wrong || 0;
      r.hintOpened += st.hintOpened || 0;
      r.aiAsked += st.aiAsked || 0;
      r.riskScore += (st.wrong || 0) * 3.5 + (st.hintOpened || 0) * 1.2 + (st.aiAsked || 0) * 1.8 - (st.recentStreak || 0) * 1.2;
    });

    // 2) 来自当前错题本（天梯 + 整卷）
    const Q = env.QUESTIONS || {};
    const qLookup = {};
    Object.entries(Q).forEach(([lv, qs]) => {
      (qs || []).forEach(q => { qLookup[q.id] = { q, levelId: lv }; });
    });

    (appState.mistakes || []).forEach(qid => {
      const info = qLookup[qid];
      if (!info || !TAGS) return;
      const tags = resolveTagsForEnv(env, { source: "ladder", levelId: info.levelId, ...info.q });
      tags.kpIds.forEach(kid => {
        const r = ensureKpRow(kid);
        if (!r) return;
        r.mistakeCount += 1;
        r.riskScore += 5;
      });
    });

    (appState.examMistakes || []).forEach(m => {
      if (!TAGS) return;
      const tags = resolveTagsForEnv(env, { source: "exam", ...m });
      tags.kpIds.forEach(kid => {
        const r = ensureKpRow(kid);
        if (!r) return;
        r.mistakeCount += 1;
        r.riskScore += 5.5;
      });
    });

    // 3) 来自 6 大盲区考前体检
    const diagWeakAreas = [];
    if (appState.examDiagnostic && appState.examDiagnostic.results && KP && KP.DIAGNOSTIC_SPEC) {
      KP.DIAGNOSTIC_SPEC.forEach(spec => {
        if (appState.examDiagnostic.results[spec.levelId] === false) {
          diagWeakAreas.push(spec.area);
          const r = ensureKpRow(spec.kpId);
          if (r) r.riskScore += 6;
        }
      });
    }

    // 4) 来自 L2 Memory
    const activeMemories = store.memories.filter(m => m.status !== "mastered");
    const masteredMemories = store.memories.filter(m => m.status === "mastered");
    const errorTypeCounts = {};
    const patternRisk = {};

    activeMemories.forEach(m => {
      errorTypeCounts[m.errorType || "other"] = (errorTypeCounts[m.errorType || "other"] || 0) + (m.reinforceCount || 1);
      (m.kpIds || []).forEach(kid => {
        const r = ensureKpRow(kid);
        if (!r) return;
        if (m.type === "pitfall") {
          r.activePitfalls += 1;
          r.riskScore += 4.5 * Math.min(m.reinforceCount || 1, 4);
        }
      });
      (m.patternTags || []).forEach(pid => {
        patternRisk[pid] = (patternRisk[pid] || 0) + (m.type === "pitfall" ? 3 : 1) * (m.reinforceCount || 1);
      });
    });

    Object.entries(store.signals.patternStats || {}).forEach(([pid, ps]) => {
      patternRisk[pid] = (patternRisk[pid] || 0) + (ps.wrong || 0) * 2.5 + (ps.aiAsked || 0) * 1.2;
    });

    const weakKps = Object.values(kpScores)
      .filter(r => r.riskScore > 0.5)
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 8);

    const riskyPatterns = Object.entries(patternRisk)
      .map(([id, score]) => ({
        id,
        score,
        info: TAGS ? TAGS.getPatternInfo(id) : null
      }))
      .filter(x => x.score > 0 && x.info)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    const litKpCount = Object.keys(appState.discoveredKps || {}).length;
    const totalKpCount = KP && KP.ITEMS ? KP.ITEMS.length : env.defaultTotalKp;
    const examRecords = Object.entries(appState.examRecords || {});
    const avgExamScore = examRecords.length
      ? Math.round(examRecords.reduce((acc, [, r]) => acc + (r.bestScore || 0), 0) / examRecords.length)
      : null;

    return {
      litKpCount,
      totalKpCount,
      completedLevelCount: Object.keys(appState.completedLevels || {}).length,
      examCount: examRecords.length,
      avgExamScore,
      ladderMistakeCount: (appState.mistakes || []).length,
      examMistakeCount: (appState.examMistakes || []).length,
      activeMemoryCount: activeMemories.length,
      masteredMemoryCount: masteredMemories.length,
      threadCount: Object.keys(store.threads || {}).length,
      diagWeakAreas,
      weakKps,
      riskyPatterns,
      errorTypeCounts
    };
  }

  // ==================== 5. 编译「给 AI 读的 MEMORY.md 学情档案包」 ====================
  function buildMemoryPacketMarkdown(appState, opts = {}) {
    const store = ensureStore(appState);
    const env = getSubjectEnv(store.subject);
    const obj = computeObjectiveProfile(appState);
    const KP = env.KP;
    const TAGS = env.TAGS;
    const {
      groupIds = null,          // null 表示全部板块；数组表示仅筛选指定板块
      includeMistakes = true,
      includeThreads = true,
      includePromptFooter = true
    } = opts;

    const groupSet = Array.isArray(groupIds) && groupIds.length ? new Set(groupIds) : null;
    const kpMatchesGroup = kpIds => {
      if (!groupSet) return true;
      if (!kpIds || !kpIds.length) return true;
      return kpIds.some(kid => {
        const item = KP && KP.ITEM_MAP ? KP.ITEM_MAP[kid] : null;
        return item && groupSet.has(item.group);
      });
    };

    const lines = [];
    lines.push(`# 个人学习记忆档案（MEMORY.md · ${env.subjectName}）`);
    lines.push(`> 导出时间：${new Date().toLocaleString("zh-CN")} · 来源：《${env.appTitle}》AI 记忆引擎`);
    lines.push("");

    lines.push("## 1. 学习者画像与偏好");
    lines.push(`- **当前目标**：${store.profile.goal || `${env.subjectName}期末冲刺`}`);
    lines.push(`- **讲解偏好**：${store.profile.preferredStyle || "先直觉后步骤"}`);
    if (env.subject === "mathan") {
      lines.push(`- **总体进度**：已点亮细分考点 ${obj.litKpCount}/${obj.totalKpCount}，通关天梯/专项 ${obj.completedLevelCount} 关。`);
      lines.push(`- **当前隐患**：待清错题 ${obj.ladderMistakeCount} 道，未毕业避坑记忆 ${obj.activeMemoryCount} 条（已毕业 ${obj.masteredMemoryCount} 条）。`);
    } else {
      lines.push(`- **总体进度**：已点亮细分考点 ${obj.litKpCount}/${obj.totalKpCount}，通关天梯 ${obj.completedLevelCount} 关，归档北邮真题整卷 ${obj.examCount} 套${obj.avgExamScore != null ? `（均分 ${obj.avgExamScore}）` : ""}。`);
      lines.push(`- **当前隐患**：天梯错题 ${obj.ladderMistakeCount} 道，整卷错题 ${obj.examMistakeCount} 道，未毕业避坑记忆 ${obj.activeMemoryCount} 条（已毕业 ${obj.masteredMemoryCount} 条）。`);
    }
    if (obj.diagWeakAreas.length) {
      lines.push(`- **考前体检亮红灯盲区**：${obj.diagWeakAreas.join("、")}`);
    }
    lines.push("");

    if (obj.weakKps.length || obj.riskyPatterns.length) {
      lines.push("## 2. 客观数据分析：高频薄弱考点与易错套路");
      if (obj.weakKps.length) {
        lines.push("**薄弱考点 TOP（综合错题/提示/提问/复发排序）：**");
        obj.weakKps.forEach((k, i) => {
          const detail = [];
          if (k.activePitfalls) detail.push(`活跃踩坑记忆×${k.activePitfalls}`);
          if (k.mistakeCount) detail.push(`错题本×${k.mistakeCount}`);
          if (k.wrong) detail.push(`答错×${k.wrong}`);
          if (k.aiAsked) detail.push(`问AI×${k.aiAsked}`);
          lines.push(`${i + 1}. [${k.kpId}] ${k.name}（${detail.join(" · ") || "需巩固"}）`);
        });
      }
      if (obj.riskyPatterns.length) {
        lines.push("");
        lines.push("**高频易错跨章节套路：**");
        obj.riskyPatterns.forEach(p => {
          lines.push(`- ${p.info.icon} ${p.info.name}（风险分 ${Math.round(p.score)}）`);
        });
      }
      lines.push("");
    }

    const filteredMems = store.memories.filter(m => kpMatchesGroup(m.kpIds));
    const activePitfalls = filteredMems.filter(m => m.status !== "mastered" && m.type === "pitfall");
    const activeInsights = filteredMems.filter(m => m.status !== "mastered" && m.type !== "pitfall");
    const mastered = filteredMems.filter(m => m.status === "mastered");

    lines.push("## 3. 长期认知记忆（L2 Distilled Memory）");
    if (!filteredMems.length) {
      lines.push("- （暂无沉淀的对话记忆；请先依据第 2、4 节的客观刷题与错题数据进行诊断）");
    } else {
      if (activePitfalls.length) {
        lines.push("### 🚧 活跃踩坑与薄弱盲区（重点防复发）");
        activePitfalls.forEach(m => {
          const kpStr = (m.kpIds || []).map(k => (TAGS ? TAGS.getKpName(k) : k)).join(" / ") || "综合";
          const errStr = TAGS ? TAGS.getErrorTypeInfo(m.errorType).label : (m.errorType || "");
          const patStr = (m.patternTags || []).map(p => (TAGS && TAGS.getPatternInfo(p) ? TAGS.getPatternInfo(p).name : p)).join("、");
          lines.push(`- [复发×${m.reinforceCount || 1} | ${errStr} | ${kpStr}${patStr ? " · " + patStr : ""}] ${m.summary}${m.detail ? `（补充：${m.detail}）` : ""}`);
        });
      }
      if (activeInsights.length) {
        lines.push("### 💡 已讲通的顿悟直觉与解题策略");
        activeInsights.forEach(m => {
          const kpStr = (m.kpIds || []).map(k => (TAGS ? TAGS.getKpName(k) : k)).join(" / ") || "综合";
          lines.push(`- [${m.type === "strategy" ? "策略" : "顿悟"} | ${kpStr}] ${m.summary}`);
        });
      }
      if (mastered.length) {
        lines.push(`### ✅ 已跨过并毕业的历史坑点（${mastered.length} 条）`);
        mastered.slice(0, 8).forEach(m => {
          lines.push(`- ~~${m.summary}~~`);
        });
      }
    }
    lines.push("");

    if (includeMistakes) {
      const Q = env.QUESTIONS || {};
      const qLookup = {};
      Object.entries(Q).forEach(([lv, qs]) => {
        (qs || []).forEach(q => { qLookup[q.id] = { q, levelId: lv }; });
      });

      const mistakeLines = [];
      (appState.examMistakes || []).slice(0, 12).forEach(m => {
        const tags = resolveTagsForEnv(env, { source: "exam", ...m });
        if (!kpMatchesGroup(tags.kpIds)) return;
        const wc = store.signals.wrongChoices[m.id];
        mistakeLines.push(`- [整卷 ${m.examTitle} ${m.no}] ${cleanMathText(m.prompt).slice(0, 120)}${wc ? `（曾错选：${wc.pickedText}）` : ""}`);
      });
      (appState.mistakes || []).slice(0, 12).forEach(qid => {
        const info = qLookup[qid];
        if (!info) return;
        const tags = resolveTagsForEnv(env, { source: "ladder", levelId: info.levelId, ...info.q });
        if (!kpMatchesGroup(tags.kpIds)) return;
        const wc = store.signals.wrongChoices[qid];
        mistakeLines.push(`- [天梯 ${info.levelId}] ${cleanMathText(info.q.prompt).slice(0, 120)}${wc ? `（曾错选：${wc.pickedText}）` : ""}`);
      });

      if (mistakeLines.length) {
        lines.push("## 4. 当前未消除的代表性错题");
        lines.push(...mistakeLines);
        lines.push("");
      }
    }

    if (includeThreads) {
      const threads = Object.values(store.threads || {})
        .filter(t => t && (t.summary || (t.messages && t.messages.length)) && kpMatchesGroup(t.kpIds))
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
        .slice(0, 10);
      if (threads.length) {
        lines.push("## 5. 近期单题 AI 答疑摘要（L1 Threads）");
        threads.forEach(t => {
          const sum = t.summary || cleanMathText((t.messages[t.messages.length - 1] || {}).content || "").slice(0, 110);
          lines.push(`- [${t.title || t.qid}] ${sum}`);
        });
        lines.push("");
      }
    }

    if (includePromptFooter) {
      lines.push("---");
      lines.push("## 给 AI 私教的复盘指令");
      lines.push(`请仔细阅读上面这份我的《${env.subjectName}》个人学习记忆档案，直接代劳帮我完成考前深度复盘：`);
      lines.push("1. **跨题根因画像**：揪出我 3 个最致命的共性失分习惯（不要泛泛而谈，要结合上面具体考点与错因）；");
      lines.push("2. **最短提分路线**：按“期末高频 × 我当前失分风险”给我排 3 天突击顺序；");
      lines.push("3. **防重踩自测**：针对我最容易复发的 2 个坑，各出 1 道 1 分钟能检验真懂假懂的变式小题（先别给答案，等我回答再批改）。");
    }

    return lines.join("\n");
  }

  // ==================== 6. 精简「复制题目问外部 AI」（去冗余模板，直给干净题干） ====================
  function buildSmartQuestionPrompt(appState, ctx) {
    const store = ensureStore(appState);
    const wc = ctx.qid ? store.signals.wrongChoices[ctx.qid] : null;

    const lines = [`题目：${cleanMathText(ctx.prompt || "")}`];
    if (Array.isArray(ctx.options) && ctx.options.length) {
      lines.push("选项：");
      ctx.options.forEach((opt, i) => {
        lines.push(`${String.fromCharCode(65 + i)}. ${cleanMathText(opt)}`);
      });
    }
    if (ctx.userWrongChoice || (wc && wc.pickedText)) {
      lines.push(`我刚选了：${ctx.userWrongChoice || wc.pickedText}`);
    }
    if (ctx.scratchpad && String(ctx.scratchpad).trim()) {
      lines.push(`我的思路：${String(ctx.scratchpad).trim()}`);
    }
    lines.push("");
    lines.push("请用简洁清晰的步骤解答，直奔核心思路和最终答案，不用展开多余铺垫。");
    return lines.join("\n");
  }

  // 解析用户从外部 DeepSeek/豆包 贴回来的文本（自动识别 [MEMORY_CARD] 或 JSON 块）
  function parseExternalReply(rawText) {
    const text = String(rawText || "").trim();
    if (!text) return null;

    const mapType = s => {
      if (/顿悟|直觉|口诀|aha/i.test(s)) return "aha";
      if (/策略|套路|方法|strategy/i.test(s)) return "strategy";
      return "pitfall";
    };
    const mapErr = s => {
      if (/概念|定义|concept/i.test(s)) return "concept";
      if (/变形|构造|配凑|transform/i.test(s)) return "transform";
      if (/条件|边界|参数|boundary/i.test(s)) return "boundary";
      if (/步骤|正交|单位|steps/i.test(s)) return "steps";
      if (/计算|符号|粗心|calc/i.test(s)) return "calc";
      return "other";
    };

    const cards = [];
    const blockRe = /\[MEMORY_CARD\]([\s\S]*?)\[\/MEMORY_CARD\]/gi;
    let m;
    while ((m = blockRe.exec(text)) !== null) {
      const body = m[1];
      const typeM = body.match(/类型[:：]\s*(.+)/);
      const errM = body.match(/错因[:：]\s*(.+)/);
      const sumM = body.match(/(?:一句话记忆|记忆|总结|summary)[:：]\s*(.+)/i);
      if (sumM && sumM[1].trim()) {
        cards.push({
          action: "ADD",
          type: mapType(typeM ? typeM[1] : ""),
          errorType: mapErr(errM ? errM[1] : ""),
          summary: sumM[1].trim().replace(/^["「]|["」]$/g, "")
        });
      }
    }

    // 也支持贴回来的 JSON
    if (!cards.length) {
      const jsonM = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/(\{[\s\S]*"summary"[\s\S]*\})/);
      if (jsonM) {
        try {
          const parsed = JSON.parse(jsonM[1]);
          const list = Array.isArray(parsed.operations) ? parsed.operations : [parsed];
          list.forEach(item => {
            if (item && item.summary) {
              cards.push({
                action: item.action || "ADD",
                type: mapType(item.type || ""),
                errorType: mapErr(item.errorType || ""),
                summary: String(item.summary).trim()
              });
            }
          });
        } catch {}
      }
    }

    const cleanBody = text.replace(blockRe, "").trim();
    return {
      cleanBody: cleanBody || text,
      cards
    };
  }

  return {
    SCHEMA_VERSION,
    getSubjectEnv,
    resolveTagsForEnv,
    createDefaultCompanion,
    createEmptyMemoryStore,
    ensureStore,
    cleanMathText,
    recordAttempt,
    recordHintOpened,
    recordAiAsked,
    recallForQuestion,
    recallSimilarMistakes,
    getThread,
    upsertThread,
    deleteThread,
    addOrMergeMemory,
    applyConsolidationResult,
    updateMemoryById,
    toggleMemoryStatus,
    deleteMemoryById,
    getQuestionMemories,
    hasQuestionMemoryOrThread,
    computeObjectiveProfile,
    buildMemoryPacketMarkdown,
    buildSmartQuestionPrompt,
    parseExternalReply
  };
})();
